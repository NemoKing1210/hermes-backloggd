"""Steam store data: regional prices, reviews, tags and optional FX conversion."""

from __future__ import annotations

import json
import time
import urllib.parse
from datetime import UTC, datetime, timedelta
from pathlib import Path

from ..library import search_key
from ..storage import JsonStore

CACHE_VERSION = 1
DETAILS_TTL = 7 * 24 * 3600
SEARCH_TTL = 30 * 24 * 3600
TAGS_TTL = 30 * 24 * 3600
FX_TTL = 12 * 3600
MIN_MATCH = 0.75

STORE = "https://store.steampowered.com"
SEARCH_URL = f"{STORE}/api/storesearch/"
APPDETAILS_URL = f"{STORE}/api/appdetails"
REVIEWS_URL = f"{STORE}/appreviews/{{appid}}"
STEAMSPY_URL = "https://steamspy.com/api.php"
FX_URL = "https://open.er-api.com/v6/latest/{currency}"

REGION_BY_LOCALE = {
    "ru": "ru",
    "pt": "br",
    "zh": "cn",
    "zh-hant": "hk",
    "ja": "jp",
    "ko": "kr",
    "uk": "ua",
    "de": "de",
    "fr": "fr",
    "es": "es",
    "it": "it",
    "tr": "tr",
    "ar": "ae",
}


def _title_match(query: str, candidate: str) -> float:
    """1.0 only for the same title; otherwise word overlap, roman numerals included.

    ``tokens()`` drops stopwords such as ``ii``, which makes "Hades II" and
    "Hades" identical. Steam search must tell them apart, so this comparison
    keeps every word and demands a near-perfect overlap.
    """
    left, right = search_key(query).split(), search_key(candidate).split()
    if not left or not right:
        return 0.0
    if left == right:
        return 1.0
    shared = len(set(left) & set(right))
    return shared / len(set(left) | set(right))


def _normalize_locale(locale: str) -> str:
    candidate = (locale or "").strip().lower().replace("_", "-")
    if candidate in REGION_BY_LOCALE:
        return candidate
    return candidate.split("-", 1)[0]


def resolve_store_region(config: dict, app_locale: str) -> str:
    """Explicit two-letter region, else the locale map, else the world (us)."""
    prices = (config or {}).get("prices") or {}
    region = prices.get("storeRegion")
    if isinstance(region, str) and len(region) == 2 and region.isalpha():
        return region.lower()
    return REGION_BY_LOCALE.get(_normalize_locale(app_locale), "us")


def _now() -> datetime:
    return datetime.now(UTC)


class SteamEnricher:
    """Store lookups keyed by appid, region and language, cached on disk."""

    def __init__(
        self,
        data_dir: Path,
        client_factory,
        *,
        convert: bool = False,
        currency: str = "USD",
        sleep=time.sleep,
    ):
        self.data_dir = Path(data_dir)
        self._client_factory = client_factory
        self._client = None
        self._last_json_ok = False
        self._last_search_ok = False
        self._last_appdetails_ok = False
        self.convert = convert
        self.currency = (currency or "USD").upper()
        self._sleep = sleep
        self.store = JsonStore(self.data_dir / "steam_cache.json")

    # -- plumbing -----------------------------------------------------------

    def _get_client(self):
        if self._client is None:
            self._client = self._client_factory()
        return self._client

    def _cache(self) -> dict:
        data = self.store.read({})
        return data if isinstance(data, dict) else {}

    def _save(self, cache: dict) -> None:
        self.store.write(cache)

    def _valid(self, entry, ttl: int) -> bool:
        if not isinstance(entry, dict) or entry.get("v") != CACHE_VERSION:
            return False
        try:
            stamped = datetime.fromisoformat(entry.get("at", ""))
        except ValueError:
            return False
        if stamped.tzinfo is None:
            stamped = stamped.replace(tzinfo=UTC)
        return _now() - stamped < timedelta(seconds=ttl)

    def _json(self, url: str) -> dict:
        self._last_json_ok = False
        try:
            response = self._get_client().get(url)
        except Exception:  # noqa: BLE001 - one failed source must not break a page
            return {}
        if getattr(response, "status", 0) >= 400:
            return {}
        try:
            payload = json.loads(response.text or "")
        except ValueError:
            return {}
        if not isinstance(payload, dict):
            return {}
        self._last_json_ok = True
        return payload

    def _cached_json(self, cache: dict, key: str, ttl: int) -> dict | None:
        entry = cache.get(key)
        if self._valid(entry, ttl):
            return entry["data"]
        return None

    # -- lookups ------------------------------------------------------------

    def _search(self, title: str, *, force: bool = False) -> dict:
        cache = self._cache()
        key = f"search:{search_key(title)}"
        cached = None if force else self._cached_json(cache, key, SEARCH_TTL)
        if cached is not None:
            self._last_search_ok = True
            return cached
        query = urllib.parse.urlencode({"term": title, "cc": "us", "l": "en"})
        payload = self._json(f"{SEARCH_URL}?{query}")
        if not self._last_json_ok:
            self._last_search_ok = False
            return {"appid": None, "name": "", "match": 0.0}
        self._last_search_ok = True
        best: dict = {"appid": None, "name": "", "match": 0.0}
        for item in payload.get("items") or []:
            if not isinstance(item, dict):
                continue
            score = _title_match(title, str(item.get("name") or ""))
            if score > best["match"]:
                best = {
                    "appid": int(item.get("id") or 0),
                    "name": str(item.get("name") or ""),
                    "match": round(score, 2),
                }
        if best["match"] < MIN_MATCH:
            best = {"appid": None, "name": "", "match": 0.0}
        cache[key] = {"v": CACHE_VERSION, "at": _now().isoformat(), "kind": "search", "data": best}
        self._save(cache)
        return best

    def resolve_appid(self, title: str) -> int | None:
        appid = self._search(title).get("appid")
        return int(appid) if appid else None

    def _appdetails(self, appid: int, region: str, language: str) -> tuple[dict | None, str]:
        cache = self._cache()
        key = f"appdetails:{appid}:{region}:{language}"
        cached = self._cached_json(cache, key, DETAILS_TTL)
        if cached is not None:
            return cached.get("data"), cached.get("region", region)

        data, used_region = None, region
        any_ok = False
        for cc, lang in ((region, language), ("us", "en")):
            query = urllib.parse.urlencode({"appids": appid, "cc": cc, "l": lang})
            payload = self._json(f"{APPDETAILS_URL}?{query}")
            any_ok = any_ok or self._last_json_ok
            node = payload.get(str(appid)) or {}
            if node.get("success") and isinstance(node.get("data"), dict):
                data, used_region = node["data"], cc
                break
        self._last_appdetails_ok = any_ok
        if not any_ok:
            return None, region
        cache = self._cache()
        cache[key] = {
            "v": CACHE_VERSION,
            "at": _now().isoformat(),
            "kind": "details",
            "data": {"data": data, "region": used_region},
        }
        self._save(cache)
        return data, used_region

    def _reviews(self, appid: int) -> dict:
        cache = self._cache()
        key = f"reviews:{appid}"
        cached = self._cached_json(cache, key, DETAILS_TTL)
        if cached is not None:
            return cached
        url = REVIEWS_URL.format(appid=appid) + "?json=1&language=all&purchase_type=all"
        payload = self._json(url)
        if not self._last_json_ok:
            return {}
        summary = payload.get("query_summary")
        reviews = summary if isinstance(summary, dict) else {}
        cache = self._cache()
        cache[key] = {"v": CACHE_VERSION, "at": _now().isoformat(), "kind": "reviews", "data": reviews}
        self._save(cache)
        return reviews

    def _tags(self, appid: int) -> dict:
        cache = self._cache()
        key = f"tags:{appid}"
        cached = self._cached_json(cache, key, TAGS_TTL)
        if cached is not None:
            return cached
        payload = self._json(f"{STEAMSPY_URL}?request=appdetails&appid={appid}")
        if not self._last_json_ok:
            return {"tags": [], "owners": None, "average_playtime": None, "positive": None, "negative": None}
        raw_tags = payload.get("tags")
        tags: list[str] = []
        if isinstance(raw_tags, dict):
            ordered = sorted(raw_tags.items(), key=lambda item: -(item[1] or 0))
            tags = [name for name, _ in ordered[:10]]
        data = {
            "tags": tags,
            "owners": payload.get("owners"),
            "average_playtime": payload.get("average_forever"),
            "positive": payload.get("positive"),
            "negative": payload.get("negative"),
        }
        cache = self._cache()
        cache[key] = {"v": CACHE_VERSION, "at": _now().isoformat(), "kind": "tags", "data": data}
        self._save(cache)
        return data

    def cached_tags(self, title: str) -> list[str] | None:
        """Tags for a title from this cache only — never touches the network.

        Similarity scoring runs over the whole library on a page load, so it may
        only use Steam data a previous lookup already stored.
        """
        cache = self._cache()
        search = self._cached_json(cache, f"search:{search_key(title)}", SEARCH_TTL)
        appid = (search or {}).get("appid")
        if not appid:
            return None
        tags = self._cached_json(cache, f"tags:{int(appid)}", TAGS_TTL)
        if not tags:
            return None
        return list(tags.get("tags") or [])

    def _fx(self, price, currency: str | None) -> dict | None:
        if not self.convert or price is None or not currency:
            return None
        target = self.currency
        source_currency = currency.upper()
        if source_currency == target:
            return None
        cache = self._cache()
        key = f"fx:{source_currency}:{target}"
        cached = self._cached_json(cache, key, FX_TTL)
        if cached is not None:
            result = dict(cached)
            rate = result.get("rate")
            if isinstance(rate, (int, float)):
                result["amount"] = round(price * float(rate), 2)
            return result
        payload = self._json(FX_URL.format(currency=source_currency))
        if not self._last_json_ok:
            return None
        rate = (payload.get("rates") or {}).get(target)
        if not isinstance(rate, (int, float)):
            return None
        data = {
            "currency": target,
            "rate": float(rate),
            "date": payload.get("time_last_update_utc"),
            "source": "open.er-api.com",
        }
        cache = self._cache()
        cache[key] = {"v": CACHE_VERSION, "at": _now().isoformat(), "kind": "fx", "data": data}
        self._save(cache)
        return {**data, "amount": round(price * float(rate), 2)}

    # -- public API ---------------------------------------------------------

    def game(
        self, title: str, *, region: str, language: str, appid: int | None = None, refresh: bool = False
    ) -> dict | None:
        search = self._search(title, force=refresh)
        if appid is None:
            if not self._last_search_ok:
                return None
            appid = search.get("appid")
        match = search.get("match", 0.0)
        cache = self._cache()
        key = f"game:{appid or 'none'}:{region}:{language}:{search_key(title)}"
        if not refresh and self._valid(cache.get(key), DETAILS_TTL):
            return cache[key]["data"]

        result = None
        if appid:
            details, used_region = self._appdetails(int(appid), region, language)
            if details is None and not self._last_appdetails_ok:
                return None
            if details is not None:
                price_overview = details.get("price_overview") or {}
                price = (
                    round(price_overview["final"] / 100, 2)
                    if price_overview.get("final") is not None
                    else None
                )
                currency = price_overview.get("currency")
                tags = self._tags(int(appid))
                reviews = self._reviews(int(appid))
                if not reviews:
                    positive, negative = tags.get("positive"), tags.get("negative")
                    if isinstance(positive, int) and isinstance(negative, int):
                        reviews = {
                            "total_positive": positive,
                            "total_reviews": positive + negative,
                            "source": "steamspy",
                        }
                result = {
                    "appid": int(appid),
                    "name": details.get("name") or title,
                    "match": match,
                    "available": True,
                    "currency": currency,
                    "price": price,
                    "discount": int(price_overview.get("discount_percent") or 0),
                    "reviews": reviews,
                    "metacritic": (details.get("metacritic") or {}).get("score"),
                    "release": (details.get("release_date") or {}).get("date"),
                    "developer": (details.get("developers") or [""])[0],
                    "genres": [
                        item.get("description")
                        for item in details.get("genres") or []
                        if item.get("description")
                    ],
                    "categories": [
                        item.get("description")
                        for item in details.get("categories") or []
                        if item.get("description")
                    ],
                    "tags": tags.get("tags") or [],
                    "owners": tags.get("owners"),
                    "average_playtime": tags.get("average_playtime"),
                    "description": details.get("short_description") or "",
                    "screenshots": [
                        {
                            "thumbnail": shot.get("path_thumbnail"),
                            "full": shot.get("path_full"),
                        }
                        for shot in details.get("screenshots") or []
                        if isinstance(shot, dict)
                    ],
                    "fx": None,
                    "region": used_region,
                }
                result["fx"] = self._fx(price, currency)

        cache = self._cache()
        cache[key] = {"v": CACHE_VERSION, "at": _now().isoformat(), "kind": "game", "data": result}
        self._save(cache)
        return result

    def prefetch(self, titles: list[str], region: str, language: str, limit: int = 8) -> dict:
        out: dict = {}
        for title in list(titles)[: max(1, min(48, limit))]:
            try:
                out[title] = self.game(title, region=region, language=language)
            except Exception:  # noqa: BLE001 - prefetch is best effort
                out[title] = None
        return out

    def status(self) -> dict:
        cache = self._cache()
        stamps = [entry.get("at") for entry in cache.values() if isinstance(entry, dict)]
        return {
            "entries": len(cache),
            "updated_at": max(stamps) if stamps else None,
            "details": sum(1 for e in cache.values() if e.get("kind") == "game"),
            "fx": sum(1 for e in cache.values() if e.get("kind") == "fx"),
        }
