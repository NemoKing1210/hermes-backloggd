"""Turn scraped lists into one normalized, searchable library."""

from __future__ import annotations

import re

from .constants import (
    DROP_STATUSES,
    PLAYED_STATUSES,
    SECTION_IDS,
    SORT_MODES,
    STATUS_ORDER,
)
from .models import Account, Game, Library

__all__ = [
    "DROP_STATUSES",
    "PLAYED_STATUSES",
    "SECTION_IDS",
    "SORT_MODES",
    "STATUS_LISTS",
    "STATUS_ORDER",
    "build_library",
    "franchise",
    "search_key",
    "tokens",
]

STATUS_LISTS: tuple[str, ...] = ("completed", "retired", "shelved", "abandoned", "played")
PSEUDO_STATUS = "played"

STOPWORDS: frozenset[str] = frozenset(
    {
        "the",
        "of",
        "and",
        "a",
        "an",
        "edition",
        "deluxe",
        "goty",
        "remastered",
        "redux",
        "definitive",
        "complete",
        "bundle",
        "game",
        "year",
        "ii",
        "iii",
        "iv",
    }
)

# First words too generic to identify a series on their own.
GENERIC_FIRST_WORDS: frozenset[str] = frozenset(
    {
        "dead",
        "the",
        "new",
        "old",
        "war",
        "star",
        "dark",
        "black",
        "white",
        "red",
        "big",
        "little",
        "grand",
        "final",
        "last",
        "first",
        "lost",
        "deep",
        "far",
        "half",
        "space",
        "world",
        "city",
        "night",
        "time",
        "king",
    }
)

_DOT_JOIN_RE = re.compile(r"(?<=[A-Za-z])\.(?=[A-Za-z])")
_SPLIT_RE = re.compile(r"[^a-z0-9]+")


def _normalize(title: str) -> str:
    return _DOT_JOIN_RE.sub("", (title or "").lower())


def tokens(title: str) -> list[str]:
    """Search/similarity tokens: dots inside words removed, stopwords dropped."""
    return [part for part in _SPLIT_RE.split(_normalize(title)) if part and part not in STOPWORDS]


def search_key(title: str) -> str:
    """Lowercase, punctuation-free text used for substring search."""
    return " ".join(part for part in _SPLIT_RE.split(_normalize(title)) if part)


def franchise(title_tokens: list[str]) -> str:
    """Series key: one word, or two when the first word is too generic."""
    if not title_tokens:
        return ""
    if len(title_tokens) >= 2 and title_tokens[0] in GENERIC_FIRST_WORDS:
        return f"{title_tokens[0]} {title_tokens[1]}"
    return title_tokens[0]


def _statuses_for(member_lists: list[str]) -> list[str]:
    return [status for status in STATUS_ORDER if status in member_lists and status != PSEUDO_STATUS]


def build_library(profile, lists: dict[str, list], order: list, synced_at: str) -> Library:
    """Merge every list, the favorites block and play order into one Library."""
    collected: dict[str, dict] = {}

    for list_name, cards in (lists or {}).items():
        for card in cards or []:
            entry = collected.setdefault(
                card.slug, {"card": card, "lists": [], "rating": None, "cover": None}
            )
            if list_name not in entry["lists"]:
                entry["lists"].append(list_name)
            if entry["rating"] is None and card.rating is not None:
                entry["rating"] = card.rating
            if entry["cover"] is None and card.cover:
                entry["cover"] = card.cover

    favorite_cards = list(profile.favorites or [])
    for card in favorite_cards:
        collected.setdefault(
            card.slug, {"card": card, "lists": [], "rating": card.rating, "cover": card.cover}
        )
    favorite_slugs = {card.slug for card in favorite_cards}
    favorite_titles = {(card.title or "").strip().lower() for card in favorite_cards}

    ranks: dict[str, int] = {}
    for index, card in enumerate(order or []):
        ranks.setdefault(card.slug, index)

    games: dict[str, Game] = {}
    for slug, entry in collected.items():
        card = entry["card"]
        title_tokens = tokens(card.title)
        is_favorite = slug in favorite_slugs or (card.title or "").strip().lower() in favorite_titles
        games[slug] = Game(
            id=str(card.id),
            title=card.title,
            url=card.url,
            cover=entry["cover"],
            rating=entry["rating"],
            favorite=is_favorite,
            statuses=_statuses_for(entry["lists"]),
            lists=list(entry["lists"]),
            played_rank=ranks.get(slug),
            tokens=title_tokens,
            franchise=franchise(title_tokens),
            hay=search_key(card.title),
        )

    return Library(
        account=Account(
            username=profile.username,
            display_name=profile.display_name,
            avatar=profile.avatar or "",
        ),
        games=games,
        favorites=[card.slug for card in favorite_cards],
        counts=_counts(games, lists or {}),
        synced_at=synced_at,
    )


def _counts(games: dict[str, Game], lists: dict[str, list]) -> dict[str, int]:
    counts: dict[str, int] = {"total": len(games), "all": len(games)}
    for list_name in lists:
        counts[list_name] = sum(1 for game in games.values() if list_name in game.lists)
    counts["favorites"] = sum(1 for game in games.values() if game.favorite)
    counts["played_only"] = sum(
        1 for game in games.values() if PSEUDO_STATUS in game.lists and not game.statuses
    )
    for section in SECTION_IDS:
        if section in counts:
            continue
        if section in STATUS_ORDER:
            counts[section] = sum(1 for game in games.values() if section in game.statuses)
        else:
            counts[section] = sum(1 for game in games.values() if section in game.lists)
    return counts
