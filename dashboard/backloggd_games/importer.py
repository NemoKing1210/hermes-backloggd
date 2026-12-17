"""Library import planning (JSON/CSV preview, merge or replace)."""

from __future__ import annotations

import copy
import csv
import hashlib
import io
import json
import re
import urllib.parse
from datetime import UTC, datetime

from .constants import LISTS, SECTION_IDS, STATUS_LISTS, STATUS_ORDER
from .errors import PluginError, error
from .library import franchise, search_key, tokens

MAX_IMPORT_CHARS = 5_000_000
MAX_IMPORT_ENTRIES = 10_000
_ALLOWED_LISTS = set(LISTS) | set(STATUS_LISTS) | {"completed", "playing", "backlog", "wishlist"}
_ALLOWED_STATUSES = set(STATUS_ORDER) - {"played"}
_FORMULA_CHARS = "=+-@\t\r"
_URL_SLUG_RE = re.compile(r"/games/([^/?#]+)")


def _now_iso() -> str:
    return datetime.now(UTC).isoformat()


def _unprotect_cell(value: str) -> str:
    if len(value) > 1 and value[0] == "'" and value[1] in _FORMULA_CHARS:
        return value[1:]
    return value


def _slug_from_url(url: str) -> str:
    raw = (url or "").strip()
    if not raw:
        return ""
    if raw.startswith("/"):
        path = raw
    else:
        parts = urllib.parse.urlsplit(raw)
        if parts.scheme not in ("http", "https") or (parts.hostname or "").lower() not in (
            "backloggd.com",
            "www.backloggd.com",
        ):
            return ""
        path = parts.path or ""
    match = _URL_SLUG_RE.search(path)
    return match.group(1).strip().lower() if match else ""


def slugify(title: str) -> str:
    base = "-".join(search_key(title).split())
    ascii_base = re.sub(r"[^a-z0-9]+", "-", base).strip("-")
    if ascii_base:
        return ascii_base
    digest = hashlib.sha1((title or "").encode("utf-8")).hexdigest()[:8]
    return f"game-{digest}"


def _split_names(value) -> list[str]:
    if isinstance(value, str):
        parts = re.split(r"[;|]", value)
    elif isinstance(value, (list, tuple)):
        parts = list(value)
    else:
        raise error("validation_error", field="names")
    names: list[str] = []
    for part in parts:
        if not isinstance(part, str):
            continue
        cleaned = part.strip()
        if cleaned and cleaned not in names:
            names.append(cleaned)
    return names


def _parse_csv(raw_text: str) -> list[dict]:
    raw_text = raw_text.lstrip("\ufeff")
    reader = csv.DictReader(io.StringIO(raw_text))
    if not reader.fieldnames:
        raise error("import_invalid")
    headers = {str(name or "").strip().lower() for name in reader.fieldnames}
    if "title" not in headers and "name" not in headers:
        raise error("import_invalid")
    items: list[dict] = []
    for row in reader:
        values = {
            str(key or "").strip().lower(): (value if isinstance(value, str) else "")
            for key, value in row.items()
            if key is not None
        }
        if not any(value.strip() for value in values.values()):
            continue
        if len(items) >= MAX_IMPORT_ENTRIES:
            raise error("import_too_many")
        title = _unprotect_cell((values.get("title") or values.get("name") or "").strip())
        entry: dict = {"title": title}
        rating_text = values.get("rating", "").strip()
        if rating_text:
            try:
                entry["rating"] = int(rating_text)
            except ValueError:
                entry["rating"] = rating_text
        for key in ("statuses", "lists"):
            cell = values.get(key, "").strip()
            if cell:
                entry[key] = _split_names(cell)
        favorite_text = values.get("favorite", "").strip().lower()
        if favorite_text:
            entry["favorite"] = favorite_text in ("true", "1", "yes", "y", "да")
        url = _unprotect_cell(values.get("url", "").strip())
        if url:
            entry["url"] = url
            slug = _slug_from_url(url)
            if slug:
                entry["slug"] = slug
        if "slug" not in entry and title:
            entry["slug"] = slugify(title)
        items.append(entry)
    return items


def parse_import_payload(raw, *, format: str = "auto") -> list:
    """Accept an exported JSON/CSV document, a bare list, or raw file text."""
    if format not in ("auto", "json", "csv"):
        raise error("validation_error", field="format")
    if format == "csv" or (
        format == "auto"
        and isinstance(raw, str)
        and not raw.lstrip().startswith(("{", "["))
        and ("," in raw or "\n" in raw)
    ):
        if not isinstance(raw, str):
            raise error("import_invalid")
        if len(raw) > MAX_IMPORT_CHARS:
            raise error("import_too_large")
        return _parse_csv(raw)
    if isinstance(raw, str):
        if len(raw) > MAX_IMPORT_CHARS:
            raise error("import_too_large")
        try:
            raw = json.loads(raw)
        except ValueError:
            raise error("import_invalid") from None
    if isinstance(raw, dict):
        games = raw.get("games")
        if not isinstance(games, dict):
            raise error("import_invalid")
        items: list = []
        for slug, payload in games.items():
            if isinstance(payload, dict):
                item = dict(payload)
                item.setdefault("slug", str(slug))
            else:
                item = {"slug": str(slug)}
            items.append(item)
    elif isinstance(raw, list):
        items = raw
    else:
        raise error("import_invalid")
    if len(items) > MAX_IMPORT_ENTRIES:
        raise error("import_too_many")
    return items


def _int_rating(value) -> int | None:
    if value is None or value == "":
        return None
    if isinstance(value, bool):
        raise error("validation_error", field="rating")
    try:
        number = int(value)
    except (TypeError, ValueError):
        raise error("validation_error", field="rating") from None
    if not 1 <= number <= 10:
        raise error("validation_error", field="rating")
    return number


def _bool_value(value) -> bool:
    if not isinstance(value, bool):
        raise error("validation_error", field="favorite")
    return value


def _names(value, allowed: set[str], field: str) -> list[str]:
    if isinstance(value, str):
        parts = [part for part in re.split(r"[;|]", value) if part.strip()]
    elif isinstance(value, (list, tuple)):
        parts = [part for part in value if isinstance(part, str)]
    else:
        raise error("validation_error", field=field)
    result: list[str] = []
    for part in parts:
        name = str(part).strip().lower()
        if name in allowed and name not in result:
            result.append(name)
    return result


def _statuses_from_lists(lists: list[str]) -> list[str]:
    return [status for status in STATUS_ORDER if status in lists and status != "played"]


def _play_rank(value):
    if value is None or value == "":
        return None
    if isinstance(value, bool):
        raise error("validation_error", field="played_rank")
    try:
        return int(value)
    except (TypeError, ValueError):
        raise error("validation_error", field="played_rank") from None


def _recount(games: dict[str, dict]) -> dict[str, int]:
    counts: dict[str, int] = {"total": len(games), "all": len(games)}
    for section in SECTION_IDS:
        if section in counts or section in ("favorites", "played_only"):
            continue
        if section in STATUS_ORDER:
            counts[section] = sum(1 for game in games.values() if section in (game.get("statuses") or []))
        else:
            counts[section] = sum(1 for game in games.values() if section in (game.get("lists") or []))
    counts["favorites"] = sum(1 for game in games.values() if game.get("favorite") is True)
    counts["played_only"] = sum(
        1
        for game in games.values()
        if "played" in (game.get("lists") or []) and not (game.get("statuses") or [])
    )
    return counts


def plan_import(
    existing: dict | None,
    raw_items: list,
    *,
    mode: str = "merge",
    now: str | None = None,
) -> dict:
    """Return the resulting library, change summary and per-entry validation errors."""
    if mode not in ("merge", "replace"):
        raise error("validation_error", field="mode")
    timestamp = now or _now_iso()
    existing = existing if isinstance(existing, dict) else {}
    account = copy.deepcopy(existing.get("account")) if isinstance(existing.get("account"), dict) else {}
    version = existing.get("version") if isinstance(existing.get("version"), int) else 1
    synced_at = existing.get("synced_at") if isinstance(existing.get("synced_at"), str) else ""
    games: dict = (
        copy.deepcopy(existing.get("games"))
        if mode == "merge" and isinstance(existing.get("games"), dict)
        else {}
    )
    games = {slug: dict(game) for slug, game in games.items() if isinstance(game, dict)}

    changes: list[dict] = []
    errors: list[dict] = []
    created = 0
    updated = 0

    for index, raw in enumerate(raw_items):
        if not isinstance(raw, dict):
            errors.append(
                {"index": index, "title": "", "code": "validation_error", "params": {"field": "game"}}
            )
            continue
        title_value = raw.get("title")
        if not isinstance(title_value, str) or not title_value.strip():
            title_value = raw.get("name") if isinstance(raw.get("name"), str) else ""
        title = title_value.strip()
        try:
            if not title:
                raise error("validation_error", field="title")
            rating_provided = "rating" in raw
            rating = _int_rating(raw.get("rating")) if rating_provided else None
            favorite_provided = "favorite" in raw
            favorite = _bool_value(raw.get("favorite")) if favorite_provided else False
            statuses_provided = "statuses" in raw
            statuses = _names(raw.get("statuses"), _ALLOWED_STATUSES, "statuses") if statuses_provided else []
            lists_provided = "lists" in raw
            lists = _names(raw.get("lists"), _ALLOWED_LISTS, "lists") if lists_provided else []
            if lists_provided and not statuses_provided:
                statuses = _statuses_from_lists(lists)
            if statuses_provided and not lists_provided:
                lists = list(statuses)
            played_rank = _play_rank(raw.get("played_rank")) if "played_rank" in raw else None
            raw_url = raw.get("url") if isinstance(raw.get("url"), str) else ""
            raw_url = raw_url.strip()
            slug = raw.get("slug") if isinstance(raw.get("slug"), str) else ""
            slug = slug.strip().lower() or _slug_from_url(raw_url) or slugify(title)
            url = f"https://backloggd.com/games/{slug}/"
            cover = raw.get("cover") if isinstance(raw.get("cover"), str) else None
            ident = raw.get("id")
            ident = str(ident) if ident not in (None, "") and not isinstance(ident, bool) else slug
        except PluginError as exc:
            errors.append({"index": index, "title": title, "code": exc.code, "params": dict(exc.params)})
            continue

        if mode == "replace":
            if slug in games:
                errors.append(
                    {
                        "index": index,
                        "title": title,
                        "code": "validation_error",
                        "params": {"field": "slug"},
                    }
                )
                continue
            target = None
        else:
            target = slug if slug in games else None
            if target is None:
                folded = title.casefold()
                for existing_slug, game in games.items():
                    if str(game.get("title") or "").strip().casefold() == folded:
                        target = existing_slug
                        break
            if target is None and url:
                url_slug = _slug_from_url(url)
                if url_slug and url_slug in games:
                    target = url_slug

        if target is not None:
            entry = games[target]
            entry["title"] = title
            if rating_provided:
                entry["rating"] = rating
            if favorite_provided:
                entry["favorite"] = favorite
            if statuses_provided:
                entry["statuses"] = statuses
            if lists_provided:
                entry["lists"] = lists
            if "played_rank" in raw:
                entry["played_rank"] = played_rank
            entry["url"] = url
            if "cover" in raw and isinstance(raw.get("cover"), str):
                entry["cover"] = cover
            if "id" in raw:
                entry["id"] = ident
            title_tokens = tokens(title)
            entry["tokens"] = title_tokens
            entry["franchise"] = franchise(title_tokens)
            entry["hay"] = search_key(title)
            entry.setdefault("statuses", [])
            entry.setdefault("lists", [])
            entry.setdefault("favorite", False)
            entry.setdefault("rating", None)
            updated += 1
            changes.append({"index": index, "action": "update", "slug": target, "title": title})
            continue

        title_tokens = tokens(title)
        entry = {
            "id": ident,
            "title": title,
            "url": url,
            "cover": cover,
            "rating": rating if rating_provided else None,
            "favorite": favorite if favorite_provided else False,
            "statuses": statuses if statuses_provided else _statuses_from_lists(lists),
            "lists": lists if lists_provided else [],
            "played_rank": played_rank,
            "tokens": title_tokens,
            "franchise": franchise(title_tokens),
            "hay": search_key(title),
        }
        games[slug] = entry
        created += 1
        changes.append({"index": index, "action": "create", "slug": slug, "title": title})

    library = {
        "version": version,
        "account": account,
        "games": games,
        "favorites": [slug for slug, game in games.items() if game.get("favorite") is True],
        "counts": _recount(games),
        "synced_at": synced_at or timestamp,
    }
    return {
        "library": library,
        "counts": {"created": created, "updated": updated, "skipped": len(errors)},
        "changes": changes,
        "errors": errors,
    }


__all__ = [
    "MAX_IMPORT_CHARS",
    "MAX_IMPORT_ENTRIES",
    "parse_import_payload",
    "plan_import",
    "slugify",
]
