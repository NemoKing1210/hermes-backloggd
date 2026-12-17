"""How Long To Beat playtimes with strict title matching."""

from __future__ import annotations

import json
import time
from datetime import UTC, datetime, timedelta
from pathlib import Path

from ..errors import PluginError, error
from ..library import search_key
from ..storage import JsonStore

CACHE_VERSION = 1
TTL_FOUND = 90 * 24 * 3600
TTL_MISSING = 30 * 24 * 3600

INIT_URL = "https://howlongtobeat.com/api/search/site/init"
SEARCH_URL = "https://howlongtobeat.com/api/search/site"
SEARCH_SIZE = 5
MIN_OVERLAP = 0.6
# The site answers 403 to requests without a same-site referer.
SITE_HEADERS = {"referer": "https://howlongtobeat.com/", "origin": "https://howlongtobeat.com"}


def _words(title: str) -> list[str]:
    return [part for part in search_key(title).split() if part]


def _normalized(title: str) -> str:
    return search_key(title)


def _jaccard(left: list[str], right: list[str]) -> float:
    if not left or not right:
        return 0.0
    a, b = set(left), set(right)
    return len(a & b) / len(a | b)


def _hours(seconds) -> float | None:
    if isinstance(seconds, bool) or not isinstance(seconds, (int, float)) or seconds <= 0:
        return None
    return round(seconds / 3600, 1)


def _best_match(title: str, results: list[dict]) -> tuple[dict, float] | None:
    want = _normalized(title)
    best: tuple[dict, float] | None = None
    for item in results:
        if not isinstance(item, dict):
            continue
        name = str(item.get("game_name") or "")
        score = 1.0 if want and _normalized(name) == want else _jaccard(_words(title), _words(name))
        if best is None or score > best[1]:
            best = (item, score)
    if best is None or best[1] < MIN_OVERLAP:
        return None
    return best


def _now() -> datetime:
    return datetime.now(UTC)


class HltbEnricher:
    """Searches How Long To Beat for a title and caches hits and misses."""

    def __init__(self, data_dir: Path, client_factory, *, sleep=time.sleep):
        self.data_dir = Path(data_dir)
        self._client_factory = client_factory
        self._client = None
        self._token: str | None = None
        self._last_fetch_failed = False
        self._sleep = sleep
        self.store = JsonStore(self.data_dir / "hltb_cache.json")

    def _get_client(self):
        if self._client is None:
            self._client = self._client_factory()
        return self._client

    def _cache(self) -> dict:
        data = self.store.read({})
        return data if isinstance(data, dict) else {}

    def cache_size(self) -> int:
        return len(self._cache())

    def _valid(self, entry) -> bool:
        if not isinstance(entry, dict) or entry.get("v") != CACHE_VERSION:
            return False
        try:
            stamped = datetime.fromisoformat(entry.get("at", ""))
        except ValueError:
            return False
        if stamped.tzinfo is None:
            stamped = stamped.replace(tzinfo=UTC)
        ttl = entry.get("ttl") or TTL_FOUND
        return _now() - stamped < timedelta(seconds=ttl)

    def _init_token(self) -> str | None:
        url = f"{INIT_URL}?t={int(time.time() * 1000)}"
        try:
            response = self._get_client().get(url, headers=dict(SITE_HEADERS))
        except Exception:  # noqa: BLE001 - token fetch must not break a page
            return None
        if response.status == 429:
            raise error("rate_limited")
        if response.status >= 400:
            return None
        try:
            payload = json.loads(response.text or "")
        except ValueError:
            return None
        token = payload.get("token") if isinstance(payload, dict) else None
        return token if isinstance(token, str) and token else None

    def _search(self, title: str, token: str):
        body = json.dumps(
            {
                "searchType": "games",
                "searchTerms": [title],
                "size": SEARCH_SIZE,
                "searchPage": 1,
            }
        )
        return self._get_client().post(
            SEARCH_URL,
            body,
            headers={**SITE_HEADERS, "x-auth-token": token, "content-type": "application/json"},
        )

    def _fetch(self, title: str) -> dict | None:
        self._last_fetch_failed = False
        self._token = self._token or self._init_token()
        if not self._token:
            self._last_fetch_failed = True
            return None
        try:
            response = self._search(title, self._token)
        except PluginError:
            raise
        except Exception:  # noqa: BLE001 - one failed lookup must not break a batch
            self._last_fetch_failed = True
            return None
        if response.status == 403:
            self._token = self._init_token()
            if not self._token:
                self._last_fetch_failed = True
                return None
            response = self._search(title, self._token)
        if response.status == 429:
            raise error("rate_limited")
        if response.status >= 400:
            self._last_fetch_failed = True
            return None
        try:
            payload = json.loads(response.text or "")
        except ValueError:
            self._last_fetch_failed = True
            return None
        results = payload.get("data") if isinstance(payload, dict) else None
        if not isinstance(results, list):
            self._last_fetch_failed = True
            return None
        match = _best_match(title, results)
        if match is None:
            return None
        item, score = match
        return {
            "main": _hours(item.get("comp_main")),
            "main_extra": _hours(item.get("comp_plus")),
            "completionist": _hours(item.get("comp_100")),
            "matched": item.get("game_name"),
            "match": round(score, 2),
        }

    def get(self, titles: list[str]) -> dict[str, dict | None]:
        cache = self._cache()
        out: dict[str, dict | None] = {}
        dirty = False
        for title in titles:
            key = _normalized(title) or str(title)
            entry = cache.get(key)
            if self._valid(entry):
                out[title] = entry["data"]
                continue
            try:
                data = self._fetch(title)
            except PluginError:
                if dirty:
                    self.store.write(cache)
                raise
            if self._last_fetch_failed:
                out[title] = None
                continue
            ttl = TTL_FOUND if data else TTL_MISSING
            cache[key] = {
                "v": CACHE_VERSION,
                "at": _now().isoformat(),
                "ttl": ttl,
                "data": data,
            }
            out[title] = data
            dirty = True
        if dirty:
            self.store.write(cache)
        return out
