"""Library snapshots, diffs and insights for the history view."""

from __future__ import annotations

from datetime import UTC, datetime

MAX_SNAPSHOTS = 24
DROPPED_STATUSES = frozenset({"shelved", "abandoned", "retired"})


def _now_iso() -> str:
    return datetime.now(UTC).isoformat()


def _totals(games: dict[str, dict]) -> dict:
    total = len(games)
    ratings = [g["rating"] for g in games.values() if isinstance(g.get("rating"), int)]
    statuses = [(g.get("statuses") or []) for g in games.values()]
    lists = [(g.get("lists") or []) for g in games.values()]
    return {
        "total": total,
        "rated": len(ratings),
        "unrated": total - len(ratings),
        "average_rating": round(sum(ratings) / len(ratings), 1) if ratings else 0.0,
        "favorites": sum(1 for g in games.values() if g.get("favorite") is True),
        "completed": sum(1 for status in statuses if "completed" in status),
        "playing": sum(1 for status in statuses if "playing" in status),
        "dropped": sum(1 for status in statuses if set(status) & DROPPED_STATUSES),
        "backlog": sum(1 for names in lists if "backlog" in names),
        "wishlist": sum(1 for names in lists if "wishlist" in names),
    }


def snapshot_from_library(library, captured_at: str | None = None) -> dict:
    games = {
        slug: {
            "title": game.title,
            "rating": game.rating,
            "favorite": bool(game.favorite),
            "statuses": list(game.statuses),
            "lists": list(game.lists),
        }
        for slug, game in sorted(library.games.items())
    }
    synced_at = library.synced_at or captured_at or _now_iso()
    totals = _totals(games)
    return {
        "synced_at": synced_at,
        "captured_at": captured_at or _now_iso(),
        "total": totals["total"],
        "totals": totals,
        "games": games,
    }


def add_snapshot(snapshots: list[dict], snapshot: dict, *, max_snapshots: int = MAX_SNAPSHOTS) -> list[dict]:
    """Append ``snapshot``, skipping only an identical repeat of the latest one."""
    items = [item for item in (snapshots or []) if isinstance(item, dict)]
    if (
        items
        and items[-1].get("synced_at") == snapshot.get("synced_at")
        and items[-1].get("games") == snapshot.get("games")
    ):
        return items
    items.append(snapshot)
    if len(items) > max_snapshots:
        items = items[-max_snapshots:]
    return items


def _row(slug: str, game: dict) -> dict:
    return {
        "slug": slug,
        "title": str(game.get("title") or slug),
        "rating": game.get("rating"),
    }


def diff_snapshots(previous: dict | None, current: dict | None) -> dict | None:
    if not isinstance(previous, dict) or not isinstance(current, dict):
        return None
    before = previous.get("games") if isinstance(previous.get("games"), dict) else {}
    after = current.get("games") if isinstance(current.get("games"), dict) else {}
    added = [_row(slug, game) for slug, game in after.items() if slug not in before]
    removed = [_row(slug, game) for slug, game in before.items() if slug not in after]
    completed: list[dict] = []
    started: list[dict] = []
    dropped: list[dict] = []
    rating_changed: list[dict] = []
    favorite_added: list[dict] = []
    favorite_removed: list[dict] = []
    for slug, old in before.items():
        new = after.get(slug)
        if not isinstance(old, dict) or not isinstance(new, dict):
            continue
        old_statuses = set(old.get("statuses") or [])
        new_statuses = set(new.get("statuses") or [])
        if "completed" not in old_statuses and "completed" in new_statuses:
            completed.append(_row(slug, new))
        if "playing" not in old_statuses and "playing" in new_statuses:
            started.append(_row(slug, new))
        if not (old_statuses & DROPPED_STATUSES) and (new_statuses & DROPPED_STATUSES):
            dropped.append(_row(slug, new))
        if old.get("rating") != new.get("rating"):
            rating_changed.append(
                {
                    "slug": slug,
                    "title": str(new.get("title") or slug),
                    "from": old.get("rating"),
                    "to": new.get("rating"),
                }
            )
        was_favorite = old.get("favorite") is True
        is_favorite = new.get("favorite") is True
        if not was_favorite and is_favorite:
            favorite_added.append(_row(slug, new))
        if was_favorite and not is_favorite:
            favorite_removed.append(_row(slug, new))
    return {
        "added": added,
        "removed": removed,
        "completed": completed,
        "started": started,
        "dropped": dropped,
        "rating_changed": rating_changed,
        "favorite_added": favorite_added,
        "favorite_removed": favorite_removed,
    }


def insights(previous: dict | None, current: dict | None) -> list[dict]:
    if not isinstance(previous, dict) or not isinstance(current, dict):
        return []
    old = previous.get("totals") if isinstance(previous.get("totals"), dict) else {}
    new = current.get("totals") if isinstance(current.get("totals"), dict) else {}
    result: list[dict] = []
    backlog_delta = int(new.get("backlog") or 0) - int(old.get("backlog") or 0)
    if backlog_delta > 0:
        result.append({"code": "backlog_grew", "params": {"count": backlog_delta}})
    elif backlog_delta < 0:
        result.append({"code": "backlog_shrank", "params": {"count": abs(backlog_delta)}})
    completed_delta = int(new.get("completed") or 0) - int(old.get("completed") or 0)
    if completed_delta > 0:
        result.append({"code": "completed_more", "params": {"count": completed_delta}})
    rating_delta = round(float(new.get("average_rating") or 0) - float(old.get("average_rating") or 0), 1)
    if rating_delta > 0:
        result.append({"code": "rating_up", "params": {"value": rating_delta}})
    elif rating_delta < 0:
        result.append({"code": "rating_down", "params": {"value": abs(rating_delta)}})
    return result


def _public(snapshot: dict) -> dict:
    return {
        "synced_at": snapshot.get("synced_at"),
        "captured_at": snapshot.get("captured_at"),
        "total": snapshot.get("total", (snapshot.get("totals") or {}).get("total", 0)),
        "totals": snapshot.get("totals") or {},
    }


def history_view(snapshots: list[dict]) -> dict:
    items = [item for item in (snapshots or []) if isinstance(item, dict)]
    public = [_public(item) for item in items]
    latest = items[-1] if items else None
    previous = items[-2] if len(items) >= 2 else None
    return {
        "snapshots": public,
        "summary": public[-1] if public else None,
        "latest_diff": diff_snapshots(previous, latest),
        "insights": insights(previous, latest),
    }


__all__ = [
    "MAX_SNAPSHOTS",
    "add_snapshot",
    "diff_snapshots",
    "history_view",
    "insights",
    "snapshot_from_library",
]
