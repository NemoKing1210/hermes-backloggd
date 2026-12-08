"""Score how similar two library games are, with a per-signal breakdown."""

from __future__ import annotations

from .constants import PLAYED_STATUSES

SIM_WEIGHTS = {"series": 25, "title": 20, "tags": 45, "genres": 10}
SIM_MAX = sum(SIM_WEIGHTS.values())


def _field(obj, name: str, default=None):
    if isinstance(obj, dict):
        return obj.get(name, default)
    return getattr(obj, name, default)


def jaccard(left, right) -> float | None:
    a, b = set(left or []), set(right or [])
    if not a or not b:
        return None
    return len(a & b) / len(a | b)


def overlap(left, right) -> float | None:
    """Szymkiewicz–Simpson: shared / smaller set, kinder to short tag lists."""
    a, b = set(left or []), set(right or [])
    if not a or not b:
        return None
    return len(a & b) / min(len(a), len(b))


def _genres_match(left, right) -> bool:
    """Compare primary genres: a shared secondary genre is not a genre match."""
    if isinstance(left, str):
        left = [left]
    if isinstance(right, str):
        right = [right]
    primary = [item.strip().lower() for item in left or [] if isinstance(item, str)]
    other = [item.strip().lower() for item in right or [] if isinstance(item, str)]
    return bool(primary and other and primary[0] == other[0])


def score_pair(target, other, target_enrich, other_enrich) -> tuple[int, dict]:
    """Similarity percent plus the signals that produced it."""
    parts: dict = {}
    evidence = 0.0

    target_series = _field(target, "franchise") or ""
    other_series = _field(other, "franchise") or ""
    if target_series and other_series:
        parts["series"] = target_series == other_series
        if parts["series"]:
            evidence += SIM_WEIGHTS["series"]

    title = jaccard(_field(target, "tokens"), _field(other, "tokens"))
    if title is not None:
        parts["title"] = round(title, 2)
        evidence += SIM_WEIGHTS["title"] * title

    if target_enrich and other_enrich:
        tags = overlap(target_enrich.get("tags"), other_enrich.get("tags"))
        if tags is not None:
            parts["tags"] = round(tags, 2)
            evidence += SIM_WEIGHTS["tags"] * tags
        if _genres_match(target_enrich.get("genres"), other_enrich.get("genres")):
            parts["genres"] = 1.0
            evidence += SIM_WEIGHTS["genres"]
        elif target_enrich.get("genres") and other_enrich.get("genres"):
            parts["genres"] = 0.0

    return min(round(evidence), 100), parts


def _is_played(game) -> bool:
    return bool(set(_field(game, "statuses") or []) & PLAYED_STATUSES)


def similar_games(
    target,
    games: list,
    *,
    enrichments: dict[str, dict] | None = None,
    limit: int = 8,
    min_score: int = 10,
) -> list[dict]:
    """Rank library games by similarity; same-series games always survive."""
    enrichments = enrichments or {}
    target_slug = _field(target, "slug") or _field(target, "id")
    target_enrich = enrichments.get(target_slug) or {}
    results = []
    for game in games:
        if _field(game, "id") == _field(target, "id"):
            continue
        score, signals = score_pair(
            target, game, target_enrich, enrichments.get(_field(game, "slug") or "") or {}
        )
        if score < min_score and not signals.get("series"):
            continue
        results.append(
            {"game": game, "score": score, "signals": signals, "played": _is_played(game)}
        )
    results.sort(
        key=lambda item: (
            item["played"],
            -item["score"],
            -(_field(item["game"], "rating") or 0),
            (_field(item["game"], "title") or "").lower(),
        )
    )
    return results[: max(1, min(24, limit))]
