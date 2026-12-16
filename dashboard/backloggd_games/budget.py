"""Playtime budget aggregated from How Long To Beat main-story estimates."""

from __future__ import annotations

import re

from .constants import DROP_STATUSES

_WORDS_RE = re.compile(r"[a-z0-9]+")
BUCKETS = (("short", 0.0, 10.0), ("medium", 10.0, 20.0), ("long", 20.0, float("inf")))


def _normalized(title: str) -> str:
    return " ".join(_WORDS_RE.findall((title or "").lower()))


def _bucket_of(game) -> str | None:
    statuses = set(game.statuses or [])
    if "completed" in statuses:
        return "completed"
    if "playing" in statuses:
        return "playing"
    if statuses & (DROP_STATUSES | {"retired"}):
        return "dropped"
    if "played" in (game.lists or []) and not statuses:
        return "played_only"
    if "backlog" in (game.lists or []):
        return "backlog"
    if "wishlist" in (game.lists or []):
        return "wishlist"
    return None


def _length_bucket(hours: float) -> str:
    if hours < 10:
        return "short"
    if hours <= 20:
        return "medium"
    return "long"


def compute_budget(library, hltb_cache: dict | None = None) -> dict:
    cache = hltb_cache if isinstance(hltb_cache, dict) else {}
    categories = {
        name: {"games": 0, "covered": 0, "hours": 0.0}
        for name in ("backlog", "wishlist", "playing", "completed")
    }
    buckets = {name: {"id": name, "games": 0, "hours": 0.0} for name, _, _ in BUCKETS}
    with_hltb = 0
    total = 0
    for game in library.games.values() if library is not None else []:
        total += 1
        entry = cache.get(_normalized(game.title))
        hours = entry.get("main") if isinstance(entry, dict) else None
        if isinstance(hours, bool) or not isinstance(hours, (int, float)) or hours <= 0:
            hours = None
        if hours is not None:
            with_hltb += 1
            bucket = buckets[_length_bucket(float(hours))]
            bucket["games"] += 1
            bucket["hours"] += float(hours)
        category = _bucket_of(game)
        if category in categories:
            categories[category]["games"] += 1
            if hours is not None:
                categories[category]["covered"] += 1
                categories[category]["hours"] += float(hours)
    for payload in categories.values():
        payload["hours"] = round(payload["hours"], 1)
    bucket_list = [
        {
            "id": payload["id"],
            "games": payload["games"],
            "hours": round(payload["hours"], 1),
        }
        for payload in buckets.values()
    ]
    return {
        **categories,
        "coverage": {"with_hltb": with_hltb, "total": total},
        "buckets": bucket_list,
    }


__all__ = ["BUCKETS", "compute_budget"]
