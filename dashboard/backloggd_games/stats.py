"""Library statistics for the stats page and the /games command."""

from __future__ import annotations

from collections import Counter

from .constants import DROP_STATUSES, PLAYED_STATUSES
from .library import PSEUDO_STATUS, search_key

PARTITION_ORDER: tuple[str, ...] = (
    "completed",
    "playing",
    "dropped",
    "played_only",
    "backlog",
    "wishlist",
)
DROPPED_STATUSES = frozenset(DROP_STATUSES) | {"retired"}
RATING_BANDS = (("high", 8, 10), ("mid", 6, 7), ("low", 0, 5))
LENGTH_BUCKETS = (("short", 0.0, 10.0), ("medium", 10.0, 20.0), ("long", 20.0, float("inf")))


def _bucket(game) -> str:
    statuses = set(game.statuses)
    if "completed" in statuses:
        return "completed"
    if "playing" in statuses:
        return "playing"
    if statuses & DROPPED_STATUSES:
        return "dropped"
    if PSEUDO_STATUS in game.lists and not statuses:
        return "played_only"
    if "backlog" in game.lists:
        return "backlog"
    if "wishlist" in game.lists:
        return "wishlist"
    return "played_only"


def _band(rating: int) -> str:
    if rating >= 8:
        return "high"
    if rating >= 6:
        return "mid"
    return "low"


def _game_row(game) -> dict:
    return {
        "slug": game.slug,
        "id": str(game.id),
        "title": game.title,
        "rating": game.rating,
        "cover": game.cover,
    }


def _length_bucket(hours: float) -> str:
    if hours < 10:
        return "short"
    if hours <= 20:
        return "medium"
    return "long"


def compute_stats(library, meta: dict[str, dict] | None = None, hltb: dict[str, dict] | None = None):
    meta = meta or {}
    hltb = hltb or {}
    games = list(library.games.values())
    total = len(games)

    buckets = Counter(_bucket(game) for game in games)
    partition = [{"id": key, "count": buckets.get(key, 0)} for key in PARTITION_ORDER]

    rated = [game.rating for game in games if game.rating is not None]
    bands = Counter(_band(rating) for rating in rated)
    histogram = [
        {"rating": value, "count": sum(1 for rating in rated if rating == value)}
        for value in range(10, 0, -1)
    ]
    histogram.append({"rating": "unrated", "count": total - len(rated)})

    genre_counter: Counter[str] = Counter()
    for game in games:
        entry = meta.get(game.slug) or {}
        for genre in entry.get("genres") or []:
            if isinstance(genre, str) and genre.strip():
                genre_counter[genre.strip()] += 1
    genres = [
        {"name": name, "count": count}
        for name, count in sorted(genre_counter.items(), key=lambda item: (-item[1], item[0]))
    ]

    year_counter: Counter[int] = Counter()
    with_meta = 0
    for game in games:
        entry = meta.get(game.slug) or {}
        if entry:
            with_meta += 1
        year = entry.get("year")
        if isinstance(year, int) and year > 0:
            year_counter[year] += 1
    years = [{"year": year, "count": count} for year, count in sorted(year_counter.items(), reverse=True)]

    lengths = Counter()
    for game in games:
        entry = hltb.get(search_key(game.title)) or hltb.get(game.slug) or {}
        hours = entry.get("main")
        if isinstance(hours, (int, float)) and hours > 0:
            lengths[_length_bucket(float(hours))] += 1

    series_rows = []
    by_franchise: dict[str, list] = {}
    for game in games:
        if game.franchise:
            by_franchise.setdefault(game.franchise, []).append(game)
    for name, members in by_franchise.items():
        if len(members) < 2:
            continue
        rated_members = [game for game in members if game.rating is not None]
        best = max(rated_members, key=lambda game: game.rating, default=None)
        series_rows.append(
            {
                "name": name,
                "count": len(members),
                "completed": sum(1 for game in members if "completed" in game.statuses),
                "avg": round(sum(game.rating for game in rated_members) / len(rated_members), 1)
                if rated_members
                else 0.0,
                "best": best.title if best else "",
                "best_rating": best.rating if best else None,
            }
        )
    series_rows.sort(key=lambda row: (-row["count"], row["name"]))

    top = sorted(
        (game for game in games if game.rating is not None),
        key=lambda game: (-game.rating, game.title.lower()),
    )[:10]
    recent = sorted(
        (game for game in games if game.played_rank is not None),
        key=lambda game: game.played_rank,
    )[:10]
    dropped = [
        {"slug": game.slug, "title": game.title, "statuses": list(game.statuses)}
        for game in games
        if _bucket(game) == "dropped"
    ]

    return {
        "totals": {
            "total": total,
            "rated": len(rated),
            "unrated": total - len(rated),
            "average_rating": round(sum(rated) / len(rated), 1) if rated else 0.0,
            "favorites": sum(1 for game in games if game.favorite),
            "completed": buckets.get("completed", 0),
        },
        "status_partition": partition,
        "rating_bands": {label: bands.get(label, 0) for label, _, _ in RATING_BANDS},
        "rating_histogram": histogram,
        "genres": genres,
        "series": series_rows,
        "top_games": [_game_row(game) for game in top],
        "recent": [_game_row(game) for game in recent],
        "lengths": [{"id": key, "count": lengths.get(key, 0)} for key, _, _ in LENGTH_BUCKETS],
        "years": years,
        "dropped": dropped,
        "coverage": {"meta": with_meta, "total": total},
        "played_statuses": sorted(PLAYED_STATUSES),
    }
