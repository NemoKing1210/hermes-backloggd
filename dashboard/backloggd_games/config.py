"""Versioned configuration: defaults, normalization, atomic persistence."""

from __future__ import annotations

import copy
import re

from . import librarian, paths
from .constants import SECTION_IDS, SORT_MODES
from .storage import JsonStore

CONFIG_VERSION = 4

PRESETS = ("default", "compact", "large", "quiet", "custom")
VIEWS = ("grid", "list")
AUTO_SYNC = ("off", "6h", "daily", "weekly")
SUGGEST_SOURCES = ("backlog", "wishlist", "both")
PAGE_SIZES = (12, 24, 36, 48, 72, 96, 120)
COVER_RATIOS = ("poster", "square", "wide")
BLOCK_KEYS = (
    "backloggd",
    "hltb",
    "steam",
    "screenshots",
    "metacritic",
    "similar",
    "series",
    "personal",
    "chatButton",
)
CARD_KEYS = ("title", "rating", "favorite", "status", "community")
BLOCK_DETAIL_KEYS = (
    "steamReviews",
    "steamTags",
    "steamDescription",
    "metaGenres",
    "metaDistribution",
    "similarPlayed",
)
STATS_CARD_IDS = (
    "tiles",
    "partition",
    "bands",
    "histogram",
    "genres",
    "lengths",
    "years",
    "series",
    "top",
    "recent",
    "dropped",
    "history",
    "budget",
)

DEFAULT_CONFIG: dict = {
    "version": CONFIG_VERSION,
    "account": {
        "username": "",
        "display_name": "",
        "avatar": "",
        "profile_url": "",
    },
    "appearance": {
        "preset": "default",
        "cardWidth": 160,
        "gap": 12,
        "cardRadius": 8,
        "coverRadius": 4,
        "pageSize": 48,
        "defaultSort": "played",
        "defaultView": "grid",
        "coverRatio": "poster",
        "defaultSection": "all",
        "showSectionCounts": True,
        "hideEmptySections": False,
        "sections": {"hidden": [], "order": []},
    },
    "cards": {
        "title": True,
        "rating": True,
        "favorite": True,
        "status": True,
        "community": True,
    },
    "blocks": {
        "backloggd": True,
        "hltb": True,
        "steam": True,
        "screenshots": True,
        "metacritic": True,
        "similar": True,
        "series": True,
        "personal": True,
        "chatButton": True,
        "details": {
            "steamReviews": True,
            "steamTags": True,
            "steamDescription": True,
            "metaGenres": True,
            "metaDistribution": True,
            "similarPlayed": True,
        },
    },
    "series": {"limit": 0},
    "stats": {
        "hidden": [],
        "topCount": 6,
        "genreCount": 12,
        "yearCount": 12,
        "seriesCount": 12,
    },
    "similar": {"limit": 8, "minScore": 10},
    "suggest": {"source": "both", "limit": 5},
    "prices": {
        "showNative": True,
        "storeRegion": "auto",
        "storeLanguage": "auto",
        "convert": False,
        "currency": "USD",
    },
    "data": {
        "autoSync": "daily",
        "staleAfterHours": 168,
        "metaBatch": 24,
        "requestDelayMs": 500,
        "maxPages": 20,
    },
    "notifications": {
        "enabled": False,
        "time": "09:00",
        "schedule": "weekly",
        "weekday": 0,
        "target": "telegram",
        "includeSuggestions": True,
        "includeStale": True,
    },
    "librarian": {"profile": ""},
    "writes": {"confirmBots": False},
}

TIME_RE = re.compile(r"^(?:[01]\d|2[0-3]):[0-5]\d$")
TARGET_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_.:-]{0,127}$")
NOTIFY_SCHEDULES = ("daily", "weekly")
DEFAULT_NOTIFY_TARGET = "telegram"


def is_valid_time(value) -> bool:
    return isinstance(value, str) and bool(TIME_RE.match(value.strip()))


def is_valid_target(value) -> bool:
    return isinstance(value, str) and bool(TARGET_RE.match(value.strip()))


def normalize_notify_time(value) -> str:
    return value.strip() if is_valid_time(value) else DEFAULT_CONFIG["notifications"]["time"]


def normalize_target(value) -> str:
    return value.strip() if is_valid_target(value) else DEFAULT_NOTIFY_TARGET


def _dict(value) -> dict:
    return value if isinstance(value, dict) else {}


def _int(value, default: int, lo: int, hi: int) -> int:
    try:
        number = int(value)
    except (TypeError, ValueError):
        return default
    return max(lo, min(hi, number))


def _bool(value, default: bool) -> bool:
    return value if isinstance(value, bool) else default


def _enum(value, allowed: tuple[str, ...], default: str) -> str:
    return value if isinstance(value, str) and value in allowed else default


def _text(value, default: str = "") -> str:
    return value.strip() if isinstance(value, str) else default


def _region(value, default: str = "auto") -> str:
    if isinstance(value, str):
        candidate = value.strip().lower()
        if candidate == "auto" or re.fullmatch(r"[a-z]{2}", candidate):
            return candidate
    return default


def _currency(value, default: str = "USD") -> str:
    if isinstance(value, str):
        candidate = value.strip().upper()
        if re.fullmatch(r"[A-Z]{3}", candidate):
            return candidate
    return default


def _id_list(value, allowed: tuple[str, ...]) -> list[str]:
    if not isinstance(value, list):
        return []
    seen: list[str] = []
    for item in value:
        if isinstance(item, str) and item in allowed and item not in seen:
            seen.append(item)
    return seen


def _account(raw) -> dict:
    raw = _dict(raw)
    base = DEFAULT_CONFIG["account"]
    return {
        "username": _text(raw.get("username"), base["username"]),
        "display_name": _text(raw.get("display_name"), base["display_name"]),
        "avatar": _text(raw.get("avatar"), base["avatar"]),
        "profile_url": _text(raw.get("profile_url"), base["profile_url"]),
    }


def _appearance(raw) -> dict:
    raw = _dict(raw)
    base = DEFAULT_CONFIG["appearance"]
    sections = _dict(raw.get("sections"))
    page_size = raw.get("pageSize")
    hidden = _id_list(sections.get("hidden"), SECTION_IDS)
    default_section = _enum(raw.get("defaultSection"), SECTION_IDS, base["defaultSection"])
    if default_section in hidden:
        default_section = "all"
    return {
        "preset": _enum(raw.get("preset"), PRESETS, base["preset"]),
        "cardWidth": _int(raw.get("cardWidth"), base["cardWidth"], 120, 240),
        "gap": _int(raw.get("gap"), base["gap"], 0, 32),
        "cardRadius": _int(raw.get("cardRadius"), base["cardRadius"], 0, 20),
        "coverRadius": _int(raw.get("coverRadius"), base["coverRadius"], 0, 20),
        "pageSize": page_size if page_size in PAGE_SIZES else base["pageSize"],
        "defaultSort": _enum(raw.get("defaultSort"), SORT_MODES, base["defaultSort"]),
        "defaultView": _enum(raw.get("defaultView"), VIEWS, base["defaultView"]),
        "coverRatio": _enum(raw.get("coverRatio"), COVER_RATIOS, base["coverRatio"]),
        "defaultSection": default_section,
        "showSectionCounts": _bool(raw.get("showSectionCounts"), base["showSectionCounts"]),
        "hideEmptySections": _bool(raw.get("hideEmptySections"), base["hideEmptySections"]),
        "sections": {"hidden": hidden, "order": _id_list(sections.get("order"), SECTION_IDS)},
    }


def _cards(raw) -> dict:
    raw = _dict(raw)
    return {key: _bool(raw.get(key), DEFAULT_CONFIG["cards"][key]) for key in CARD_KEYS}


def _blocks(raw) -> dict:
    raw = _dict(raw)
    details = _dict(raw.get("details"))
    result = {key: _bool(raw.get(key), DEFAULT_CONFIG["blocks"][key]) for key in BLOCK_KEYS}
    result["details"] = {
        key: _bool(details.get(key), DEFAULT_CONFIG["blocks"]["details"][key]) for key in BLOCK_DETAIL_KEYS
    }
    return result


def _series(raw) -> dict:
    raw = _dict(raw)
    base = DEFAULT_CONFIG["series"]
    return {"limit": _int(raw.get("limit"), base["limit"], 0, 50)}


def _stats(raw) -> dict:
    raw = _dict(raw)
    base = DEFAULT_CONFIG["stats"]
    return {
        "hidden": _id_list(raw.get("hidden"), STATS_CARD_IDS),
        "topCount": _int(raw.get("topCount"), base["topCount"], 1, 10),
        "genreCount": _int(raw.get("genreCount"), base["genreCount"], 1, 24),
        "yearCount": _int(raw.get("yearCount"), base["yearCount"], 1, 24),
        "seriesCount": _int(raw.get("seriesCount"), base["seriesCount"], 1, 24),
    }


def _similar(raw) -> dict:
    raw = _dict(raw)
    base = DEFAULT_CONFIG["similar"]
    return {
        "limit": _int(raw.get("limit"), base["limit"], 1, 24),
        "minScore": _int(raw.get("minScore"), base["minScore"], 0, 100),
    }


def _suggest(raw) -> dict:
    raw = _dict(raw)
    base = DEFAULT_CONFIG["suggest"]
    return {
        "source": _enum(raw.get("source"), SUGGEST_SOURCES, base["source"]),
        "limit": _int(raw.get("limit"), base["limit"], 1, 10),
    }


def _prices(raw) -> dict:
    raw = _dict(raw)
    base = DEFAULT_CONFIG["prices"]
    return {
        "showNative": _bool(raw.get("showNative"), base["showNative"]),
        "storeRegion": _region(raw.get("storeRegion"), base["storeRegion"]),
        "storeLanguage": _region(raw.get("storeLanguage"), base["storeLanguage"]),
        "convert": _bool(raw.get("convert"), base["convert"]),
        "currency": _currency(raw.get("currency"), base["currency"]),
    }


def _notifications(raw) -> dict:
    raw = _dict(raw)
    base = DEFAULT_CONFIG["notifications"]
    schedule = raw.get("schedule")
    return {
        "enabled": _bool(raw.get("enabled"), base["enabled"]),
        "time": normalize_notify_time(raw.get("time")),
        "schedule": schedule.strip().lower()
        if isinstance(schedule, str) and schedule.strip().lower() in NOTIFY_SCHEDULES
        else base["schedule"],
        "weekday": _int(raw.get("weekday"), base["weekday"], 0, 6),
        "target": normalize_target(raw.get("target")),
        "includeSuggestions": _bool(raw.get("includeSuggestions"), base["includeSuggestions"]),
        "includeStale": _bool(raw.get("includeStale"), base["includeStale"]),
    }


def _librarian(raw) -> dict:
    raw = _dict(raw)
    candidate = librarian.normalize_profile_id(raw.get("profile"))
    return {"profile": candidate if librarian.is_valid_profile_id(candidate) else ""}


def _writes(raw) -> dict:
    return {"confirmBots": _bool(_dict(raw).get("confirmBots"), False)}


def _data(raw) -> dict:
    raw = _dict(raw)
    base = DEFAULT_CONFIG["data"]
    return {
        "autoSync": _enum(raw.get("autoSync"), AUTO_SYNC, base["autoSync"]),
        "staleAfterHours": _int(raw.get("staleAfterHours"), base["staleAfterHours"], 1, 8760),
        "metaBatch": _int(raw.get("metaBatch"), base["metaBatch"], 1, 48),
        "requestDelayMs": _int(raw.get("requestDelayMs"), base["requestDelayMs"], 0, 5000),
        "maxPages": _int(raw.get("maxPages"), base["maxPages"], 1, 100),
    }


def normalize_config(raw) -> dict:
    """Return a complete, valid config; unknown keys and bad values are dropped."""
    raw = _dict(raw)
    return {
        "version": CONFIG_VERSION,
        "account": _account(raw.get("account")),
        "appearance": _appearance(raw.get("appearance")),
        "cards": _cards(raw.get("cards")),
        "blocks": _blocks(raw.get("blocks")),
        "series": _series(raw.get("series")),
        "similar": _similar(raw.get("similar")),
        "suggest": _suggest(raw.get("suggest")),
        "stats": _stats(raw.get("stats")),
        "prices": _prices(raw.get("prices")),
        "data": _data(raw.get("data")),
        "notifications": _notifications(raw.get("notifications")),
        "librarian": _librarian(raw.get("librarian")),
        "writes": _writes(raw.get("writes")),
    }


def _merge_known(current, patch):
    """Merge ``patch`` into ``current`` keeping only keys ``current`` knows."""
    result = dict(current)
    for key, value in _dict(patch).items():
        if key not in result:
            continue
        if isinstance(result[key], dict) and isinstance(value, dict):
            result[key] = _merge_known(result[key], value)
        else:
            result[key] = value
    return result


def load_config_result(path=None) -> tuple[dict, str | None]:
    store = JsonStore(path or paths.config_path())
    raw = store.read(None)
    error = store.last_error
    if raw is not None and not isinstance(raw, dict):
        error = "Config root is not an object"
    return normalize_config(raw if isinstance(raw, dict) else {}), error


def load_config(path=None) -> dict:
    return load_config_result(path)[0]


def save_config(patch: dict, path=None) -> dict:
    target = path or paths.config_path()

    def apply(current):
        base = normalize_config(current if isinstance(current, dict) else {})
        return normalize_config(_merge_known(base, patch))

    updated = JsonStore(target).update(None, apply)
    return updated


def preset_values(preset: str) -> dict | None:
    """Appearance-only partial for a named preset; ``custom`` means "keep mine"."""
    presets = {
        "default": {"cardWidth": 160, "gap": 12, "cardRadius": 8, "coverRadius": 4, "pageSize": 48},
        "compact": {"cardWidth": 120, "gap": 8, "cardRadius": 6, "coverRadius": 3, "pageSize": 72},
        "large": {"cardWidth": 220, "gap": 16, "cardRadius": 10, "coverRadius": 6, "pageSize": 36},
        "quiet": {"cardWidth": 150, "gap": 10, "cardRadius": 6, "coverRadius": 4, "pageSize": 48},
    }
    values = presets.get(preset)
    return copy.deepcopy(values) if values else None
