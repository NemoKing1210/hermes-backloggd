"""What-to-play suggestions ranked by the player's own series history."""

from __future__ import annotations

from .constants import DROP_STATUSES

PENDING_LISTS = ("backlog", "wishlist")
DROPPED_STATUSES = frozenset(DROP_STATUSES) | {"retired"}


def _pending(game) -> bool:
    return not game.statuses and any(name in (game.lists or []) for name in PENDING_LISTS)


def _dropped(game) -> bool:
    return bool(set(game.statuses) & DROPPED_STATUSES)


def _played_family_member(game) -> bool:
    return bool(set(game.statuses) - DROP_STATUSES)


def _reason(code: str, **params) -> dict:
    return {"code": code, "params": params}


def _best_rated(members: list):
    rated = [game for game in members if game.rating is not None]
    pool = rated or members
    return max(pool, key=lambda game: (game.rating or 0, -len(game.title)))


def _family_for(game, by_franchise: dict) -> list:
    key = game.franchise or ""
    if len(key) < 3:
        return []
    return [
        other
        for other in by_franchise.get(key, [])
        if other.id != game.id and other.title.lower() != game.title.lower()
    ]


def _candidate(game, source: str) -> bool:
    in_backlog = "backlog" in game.lists
    in_wishlist = "wishlist" in game.lists
    if source == "backlog" and not in_backlog:
        return False
    if source == "wishlist" and not in_wishlist:
        return False
    if source == "both" and not (in_backlog or in_wishlist):
        return False
    return not _dropped(game)


def suggest(library, *, source: str = "both", limit: int = 5, exclude=None) -> list[dict]:
    """Rank backlog/wishlist games by how close they sit to played series."""
    excluded = {str(item).strip().lower() for item in (exclude or []) if str(item).strip()}
    games = list(library.games.values())
    by_franchise: dict[str, list] = {}
    for game in games:
        key = game.franchise or ""
        if len(key) < 3:
            continue
        by_franchise.setdefault(key, []).append(game)

    results: list[dict] = []
    for game in games:
        if (game.slug or "").lower() in excluded:
            continue
        if not _candidate(game, source):
            continue
        score = 0.0
        reasons: list[dict] = []
        family = _family_for(game, by_franchise)
        played_family = [member for member in family if _played_family_member(member)]
        pending_family = [member for member in family if _pending(member)]
        dropped_family = [member for member in family if _dropped(member)]

        if played_family:
            best = _best_rated(played_family)
            score += 2.5 * ((best.rating or 6) / 10.0) * 2
            reasons.append(_reason("series_played", title=best.title, rating=best.rating))
        elif pending_family:
            score += 0.5
            reasons.append(_reason("series_planned", title=pending_family[0].title))
        elif dropped_family:
            score -= 3.0
            reasons.append(_reason("series_dropped", title=dropped_family[0].title))

        if "wishlist" in game.lists:
            score += 1.0
            reasons.append(_reason("wishlist"))

        if not any(reason["code"].startswith("series_") for reason in reasons):
            reasons.append(_reason("new_series"))

        results.append({"game": game, "score": round(score, 2), "reasons": reasons})

    results.sort(
        key=lambda item: (
            -item["score"],
            -(item["game"].rating or 0),
            item["game"].title.lower(),
        )
    )

    picks: list[dict] = []
    per_franchise: dict[str, int] = {}
    for item in results:
        key = item["game"].franchise or item["game"].title.lower()
        if per_franchise.get(key, 0) >= 2:
            continue
        per_franchise[key] = per_franchise.get(key, 0) + 1
        picks.append(item)
        if len(picks) >= max(1, min(10, limit)):
            break
    return picks
