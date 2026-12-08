"""One-shot import of the pre-rewrite bot cache.

The old plugin kept a single ``workspace/backloggd/backloggd_cache.json`` with
``lists``, ``order`` and ``favorites``. On the first account setup we translate
it into the new library format so the user does not lose a synced library.
"""

from __future__ import annotations

import json
from datetime import UTC, datetime
from pathlib import Path

from .library import build_library
from .scraper import Profile, RawCard

CACHE_NAME = "backloggd_cache.json"


def _card(row) -> RawCard | None:
    if not isinstance(row, dict):
        return None
    slug = str(row.get("slug") or "").strip()
    title = str(row.get("title") or "").strip()
    if not slug or not title:
        return None
    rating = row.get("rating")
    cover = row.get("cover")
    return RawCard(
        id=str(row.get("id") or slug),
        slug=slug,
        title=title,
        rating=int(rating) if isinstance(rating, (int, float)) else None,
        cover=cover if isinstance(cover, str) and cover else None,
    )


def _order(raw, cards: dict[str, RawCard]) -> list[RawCard]:
    ranks: dict[str, float] = {}
    for key in ("played_slugs", "played"):
        table = raw.get(key) if isinstance(raw, dict) else None
        if not isinstance(table, dict):
            continue
        for name, value in table.items():
            try:
                rank = float(value)
            except (TypeError, ValueError):
                continue
            for card in cards.values():
                if card.slug == name or card.id == str(name):
                    ranks.setdefault(card.slug, rank)
    return [cards[slug] for slug in sorted(ranks, key=lambda slug: ranks[slug]) if slug in cards]


def migrate_legacy(
    legacy_dir: Path,
    library_store,
    state_store,
    username: str,
) -> bool:
    """Import the legacy cache when it belongs to ``username`` and nothing newer exists."""
    path = Path(legacy_dir) / CACHE_NAME
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return False
    if not isinstance(data, dict):
        return False
    owner = str(data.get("user") or "").strip().lower()
    if not owner or owner != (username or "").strip().lower():
        return False
    if library_store.path.exists():
        return False

    lists: dict[str, list[RawCard]] = {}
    for name, rows in (data.get("lists") or {}).items():
        cards = [card for row in rows or [] if (card := _card(row))]
        if cards:
            lists[str(name)] = cards
    favorites = [card for row in data.get("favorites") or [] if (card := _card(row))]
    if not lists and not favorites:
        return False

    by_slug: dict[str, RawCard] = {}
    for cards in lists.values():
        for card in cards:
            by_slug.setdefault(card.slug, card)
    for card in favorites:
        by_slug.setdefault(card.slug, card)

    profile = Profile(
        username=str(data.get("user") or username),
        display_name=str(data.get("display_name") or data.get("user") or username),
        avatar=data.get("avatar") if isinstance(data.get("avatar"), str) else None,
        favorites=favorites,
    )
    synced_at = data.get("synced_at")
    library = build_library(
        profile,
        lists,
        _order(data.get("order") or {}, by_slug),
        synced_at if isinstance(synced_at, str) else "",
    )
    library_store.write(library.to_dict())

    state = state_store.read({})
    state = state if isinstance(state, dict) else {}
    state["migrated_from_legacy"] = True
    state["migrated_at"] = datetime.now(UTC).isoformat()
    state_store.write(state)
    return True
