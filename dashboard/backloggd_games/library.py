"""Turn scraped lists into one normalized, searchable library."""

from __future__ import annotations

import random
import re
import unicodedata

from .constants import (
    DROP_STATUSES,
    LISTS,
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
    "LibraryIndex",
    "build_library",
    "franchise",
    "recount_library",
    "search_key",
    "tokens",
]

STATUS_LISTS: tuple[str, ...] = ("completed", "retired", "shelved", "abandoned", "played")
PSEUDO_STATUS = "played"
# The UI sends this for "no rating"; a score of 0 is a real score.
NO_RATING = -1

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


def _normalize(title: str) -> str:
    text = unicodedata.normalize("NFKD", title or "")
    text = "".join(char for char in text if not unicodedata.combining(char))
    return _DOT_JOIN_RE.sub("", text.casefold())


def _words(title: str) -> list[str]:
    cleaned = "".join(char if char.isalnum() else " " for char in _normalize(title))
    return [part for part in cleaned.split() if part]


def tokens(title: str) -> list[str]:
    """Search/similarity tokens: dots inside words removed, stopwords dropped."""
    return [part for part in _words(title) if part not in STOPWORDS]


def search_key(title: str) -> str:
    """Lowercase, punctuation-free text used for substring search."""
    return " ".join(_words(title))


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


def recount_library(library: Library) -> dict:
    names = set(LISTS)
    for game in library.games.values():
        names.update(game.lists or [])
    return _counts(library.games, {name: [] for name in names})


def _title_key(game: Game) -> tuple[str, str]:
    return ((game.title or "").lower(), game.id)


def _status_rank(game: Game) -> int:
    ranks = [STATUS_ORDER.index(status) for status in game.statuses if status in STATUS_ORDER]
    return min(ranks, default=len(STATUS_ORDER))


def _matches(game: Game, query: str) -> bool:
    key = search_key(query)
    if not key:
        return True
    wanted = key.split()
    if all(any(token.startswith(part) for token in game.tokens) for part in wanted):
        return True
    return key in game.hay


def _ordered(games: list[Game], sort: str, seed: int) -> list[Game]:
    if sort == "shuffle":
        items = sorted(games, key=_title_key)
        random.Random(seed).shuffle(items)
        return items
    if sort == "title":
        return sorted(games, key=_title_key)
    if sort == "title_desc":
        return sorted(games, key=_title_key, reverse=True)
    if sort == "rating":
        return sorted(
            games,
            key=lambda g: (g.rating is None, -(g.rating or 0), *_title_key(g)),
        )
    if sort == "rating_asc":
        return sorted(games, key=lambda g: (g.rating is None, g.rating or 0, *_title_key(g)))
    if sort == "unrated":
        return sorted(games, key=lambda g: (g.rating is not None, *_title_key(g)))
    if sort == "played":
        return sorted(
            games,
            key=lambda g: (g.played_rank is None, g.played_rank or 0, *_title_key(g)),
        )
    if sort == "played_asc":
        return sorted(
            games,
            key=lambda g: (g.played_rank is None, -(g.played_rank or 0), *_title_key(g)),
        )
    if sort == "status":
        return sorted(games, key=lambda g: (_status_rank(g), *_title_key(g)))
    if sort == "favorites":
        return sorted(games, key=lambda g: (not g.favorite, *_title_key(g)))
    if sort == "series":
        return sorted(games, key=lambda g: (g.franchise, *_title_key(g)))
    return sorted(games, key=_title_key)


class LibraryIndex:
    """Read-only views over a Library: sections, filters, sorting, pages."""

    def __init__(self, library: Library):
        self.library = library
        self._sections: dict[str, list[Game]] = {}

    def section(self, name: str) -> list[Game]:
        selected = name if name in SECTION_IDS else "all"
        if selected not in self._sections:
            self._sections[selected] = self._select(selected)
        return list(self._sections[selected])

    def _select(self, name: str) -> list[Game]:
        games = list(self.library.games.values())
        if name == "all":
            return games
        if name == "favorites":
            return [game for game in games if game.favorite]
        if name == "played_only":
            return [game for game in games if PSEUDO_STATUS in game.lists and not game.statuses]
        if name in STATUS_ORDER:
            return [game for game in games if name in game.statuses]
        return [game for game in games if name in game.lists]

    def query(
        self,
        *,
        section: str = "all",
        rating: int | None = None,
        favorites: bool = False,
        q: str = "",
        sort: str = "played",
        offset: int = 0,
        limit: int = 48,
        seed: int = 0,
    ) -> tuple[list[Game], int]:
        items = self.section(section)
        if favorites:
            items = [game for game in items if game.favorite]
        if rating is not None:
            if int(rating) == NO_RATING:
                items = [game for game in items if game.rating is None]
            else:
                items = [game for game in items if game.rating == int(rating)]
        if q:
            items = [game for game in items if _matches(game, q)]
        ordered = _ordered(items, sort, seed)
        total = len(ordered)
        start = max(0, int(offset))
        size = max(1, min(200, int(limit)))
        return ordered[start : start + size], total
