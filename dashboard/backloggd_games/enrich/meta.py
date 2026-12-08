"""Backloggd metadata: community rating, genres, year, plays, distribution."""

from __future__ import annotations

import json
import re
import time
from datetime import UTC, datetime, timedelta
from pathlib import Path

from ..errors import PluginError
from ..scraper import BASE_URL
from ..storage import JsonStore

CACHE_VERSION = 1
TTL_SECONDS = 30 * 24 * 3600
MAX_BATCH = 48

LD_RE = re.compile(r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>', re.DOTALL)
GENRE_RE = re.compile(r'<a[^>]+href="/games/genre/[^"]*"[^>]*>([^<]+)</a>')
YEAR_RE = re.compile(r"Released:\s*(?:[A-Za-z]+\s+\d+,\s*)?(\d{4})")
PLAYS_RE = re.compile(r"([\d,]+)\s*plays", re.IGNORECASE)
DIST_RE = re.compile(r'data-stars="(\d)"[^>]*>\s*<span class="count">\s*([\d,]+)')


def _number(value) -> float | None:
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def _integer(value) -> int | None:
    number = _number(value)
    return int(number) if number is not None else None


def _strip_commas(value: str) -> int | None:
    return _integer(value.replace(",", "")) if value else None


def _aggregate(node) -> dict | None:
    if isinstance(node, dict):
        rating = node.get("aggregateRating")
        if isinstance(rating, dict) and (
            "ratingValue" in rating or "ratingCount" in rating
        ):
            return rating
        for value in node.values():
            found = _aggregate(value)
            if found is not None:
                return found
    elif isinstance(node, list):
        for value in node:
            found = _aggregate(value)
            if found is not None:
                return found
    return None


def _from_json_ld(html: str) -> dict:
    for block in LD_RE.findall(html):
        try:
            payload = json.loads(block)
        except ValueError:
            continue
        rating = _aggregate(payload)
        if rating:
            return {
                "community_rating": _number(rating.get("ratingValue")),
                "rating_count": _integer(rating.get("ratingCount")),
            }
    return {}


def parse_meta_page(html: str) -> dict:
    """Extract Backloggd community metadata; unknown values stay empty."""
    html = html or ""
    data: dict = {
        "community_rating": None,
        "rating_count": None,
        "genres": [],
        "year": None,
        "plays": None,
        "distribution": [],
    }
    data.update(_from_json_ld(html))

    genres: list[str] = []
    for name in GENRE_RE.findall(html):
        cleaned = name.strip()
        if cleaned and cleaned not in genres:
            genres.append(cleaned)
    data["genres"] = genres

    year = YEAR_RE.search(html)
    if year:
        data["year"] = int(year.group(1))
    plays = PLAYS_RE.search(html)
    if plays:
        data["plays"] = _strip_commas(plays.group(1))

    rows = [
        {"stars": int(stars), "count": _strip_commas(count)}
        for stars, count in DIST_RE.findall(html)
    ]
    rows.sort(key=lambda row: row["stars"], reverse=True)
    data["distribution"] = rows
    return data


def meta_url(slug: str) -> str:
    return f"{BASE_URL}/games/{slug}/"


def _now() -> datetime:
    return datetime.now(UTC)


class MetaEnricher:
    """Fetches and caches Backloggd metadata pages, one slug at a time."""

    def __init__(self, data_dir: Path, client_factory, *, delay: float = 0.2, sleep=time.sleep):
        self.data_dir = Path(data_dir)
        self._client_factory = client_factory
        self._client = None
        self._delay = delay
        self._sleep = sleep
        self.store = JsonStore(self.data_dir / "meta_cache.json")

    def _get_client(self):
        if self._client is None:
            self._client = self._client_factory()
        return self._client

    def cache_size(self) -> int:
        cache = self.store.read({})
        return len(cache) if isinstance(cache, dict) else 0

    def _valid(self, entry) -> bool:
        if not isinstance(entry, dict) or entry.get("v") != CACHE_VERSION:
            return False
        try:
            stamped = datetime.fromisoformat(entry.get("at", ""))
        except ValueError:
            return False
        if stamped.tzinfo is None:
            stamped = stamped.replace(tzinfo=UTC)
        return _now() - stamped < timedelta(seconds=TTL_SECONDS)

    def get(self, slugs: list[str]) -> dict[str, dict | None]:
        cache = self.store.read({})
        if not isinstance(cache, dict):
            cache = {}
        wanted = [str(slug) for slug in slugs][:MAX_BATCH]
        result: dict[str, dict | None] = {}
        pending: list[str] = []
        for slug in wanted:
            entry = cache.get(slug)
            if self._valid(entry):
                result[slug] = entry["data"]
            else:
                pending.append(slug)

        dirty = False
        for index, slug in enumerate(pending):
            try:
                response = self._get_client().get(meta_url(slug))
                if response.status >= 400:
                    result[slug] = None
                    continue
                data = parse_meta_page(response.text)
            except PluginError:
                result[slug] = None
                continue
            except Exception:  # noqa: BLE001 - one game must not break the batch
                result[slug] = None
                continue
            cache[slug] = {"v": CACHE_VERSION, "at": _now().isoformat(), "data": data}
            result[slug] = data
            dirty = True
            if index < len(pending) - 1 and self._delay:
                self._sleep(self._delay)

        if dirty:
            self.store.write(cache)
        return result
