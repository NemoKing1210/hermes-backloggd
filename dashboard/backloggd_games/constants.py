"""Shared domain vocabulary.

One source for the status/section/sort tuples used by the config schema, the
library and the UI-facing API. ``library`` re-exports the ones its public
interface documents.
"""

from __future__ import annotations

SECTION_IDS: tuple[str, ...] = (
    "all",
    "playing",
    "completed",
    "backlog",
    "wishlist",
    "retired",
    "shelved",
    "abandoned",
    "played_only",
    "favorites",
)

SORT_MODES: tuple[str, ...] = (
    "played",
    "played_asc",
    "rating",
    "rating_asc",
    "unrated",
    "title",
    "title_desc",
    "status",
    "favorites",
    "series",
    "shuffle",
)

# Lists the site exposes; the first five are filtered by game status.
STATUS_LISTS: tuple[str, ...] = ("completed", "retired", "shelved", "abandoned", "played")
LISTS: tuple[str, ...] = ("played", "playing", "backlog", "wishlist")

STATUS_ORDER: tuple[str, ...] = ("completed", "playing", "retired", "shelved", "abandoned", "played")
DROP_STATUSES: frozenset[str] = frozenset({"shelved", "abandoned"})
PLAYED_STATUSES: frozenset[str] = frozenset(
    {"completed", "playing", "played", "retired", "shelved", "abandoned"}
)
