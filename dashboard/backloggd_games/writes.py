"""Backloggd log form parsing, validation and local library patching."""

from __future__ import annotations

import html as html_lib
import json
import re
import urllib.parse
from datetime import date

from .errors import PluginError, error
from .library import franchise, recount_library, search_key, tokens
from .models import Game

WRITE_STATUSES = (
    "playing",
    "completed",
    "backlog",
    "wishlist",
    "shelved",
    "abandoned",
    "retired",
    "played",
)
OPERATIONS = ("add", "status", "rate", "favorite", "fields", "remove")
FIELD_KEYS = (
    "review",
    "reviewSpoilers",
    "startDate",
    "finishDate",
    "platform",
    "hours",
    "minutes",
)
DATE_KEYS = (
    "id",
    "range_start_date",
    "range_end_date",
    "edited",
    "status",
    "note",
    "hours",
    "minutes",
    "start_date",
    "finish_date",
)
MAX_REVIEW = 10000


def _bool(value) -> bool:
    if isinstance(value, bool):
        return value
    if isinstance(value, str):
        return value.strip().lower() in ("1", "true", "yes", "on")
    return bool(value)


def _opt_int(value) -> int | None:
    if value is None or value == "":
        return None
    if isinstance(value, bool):
        return None
    try:
        number = int(value)
    except (TypeError, ValueError):
        return None
    return number


def status_flags(status: str) -> dict:
    status = status.strip().lower() if isinstance(status, str) else ""
    if status == "playing":
        return {
            "form": {"is_play": True, "is_playing": True, "is_backlog": False, "is_wishlist": False},
            "statuses": ["playing"],
            "lists": ["playing", "played"],
        }
    if status in ("completed", "shelved", "abandoned", "retired"):
        return {
            "form": {"is_play": True, "is_playing": False, "is_backlog": False, "is_wishlist": False},
            "statuses": [status],
            "lists": [status, "played"],
        }
    if status == "played":
        return {
            "form": {"is_play": True, "is_playing": False, "is_backlog": False, "is_wishlist": False},
            "statuses": [],
            "lists": ["played"],
        }
    if status == "backlog":
        return {
            "form": {"is_play": False, "is_playing": False, "is_backlog": True, "is_wishlist": False},
            "statuses": [],
            "lists": ["backlog"],
        }
    if status == "wishlist":
        return {
            "form": {"is_play": False, "is_playing": False, "is_backlog": False, "is_wishlist": True},
            "statuses": [],
            "lists": ["wishlist"],
        }
    raise error("validation_error", field="status")


def _require_date(value, field: str) -> str:
    if not isinstance(value, str):
        raise error("validation_error", field=field)
    text = value.strip()
    if not text:
        return ""
    try:
        parsed = date.fromisoformat(text[:10])
    except ValueError:
        raise error("validation_error", field=field) from None
    if len(text) != 10:
        raise error("validation_error", field=field)
    return parsed.isoformat()


def normalize_operation(operation: str, fields: dict | None) -> dict:
    if not isinstance(operation, str) or operation not in OPERATIONS:
        raise error("validation_error", field="operation")
    raw = fields if isinstance(fields, dict) else {}
    if fields is not None and not isinstance(fields, dict):
        raise error("validation_error", field="fields")

    if operation in ("add", "status"):
        status = raw.get("status")
        if not isinstance(status, str) or status.strip().lower() not in WRITE_STATUSES:
            raise error("validation_error", field="status")
        status = status.strip().lower()
        status_flags(status)
        return {"operation": operation, "params": {"status": status}}

    if operation == "rate":
        if "rating" not in raw:
            raise error("validation_error", field="rating")
        value = raw.get("rating")
        if value is None or value == "":
            return {"operation": operation, "params": {"rating": None}}
        if isinstance(value, bool):
            raise error("validation_error", field="rating")
        try:
            rating = int(value)
        except (TypeError, ValueError):
            raise error("validation_error", field="rating") from None
        if isinstance(value, float) and value != rating:
            raise error("validation_error", field="rating")
        if rating < 1 or rating > 10:
            raise error("validation_error", field="rating")
        return {"operation": operation, "params": {"rating": rating}}

    if operation == "favorite":
        if "favorite" not in raw or not isinstance(raw.get("favorite"), bool):
            raise error("validation_error", field="favorite")
        return {"operation": operation, "params": {"favorite": raw["favorite"]}}

    if operation == "fields":
        if not raw:
            raise error("validation_error", field="fields")
        params: dict = {}
        for key, value in raw.items():
            if key not in FIELD_KEYS:
                raise error("validation_error", field=str(key))
            if key == "review":
                if not isinstance(value, str) or len(value) > MAX_REVIEW:
                    raise error("validation_error", field="review")
                params["review"] = value
            elif key == "reviewSpoilers":
                if not isinstance(value, bool):
                    raise error("validation_error", field="reviewSpoilers")
                params["reviewSpoilers"] = value
            elif key in ("startDate", "finishDate"):
                params[key] = _require_date(value, key)
            elif key == "platform":
                if value is None or value == "":
                    params[key] = None
                else:
                    if isinstance(value, bool):
                        raise error("validation_error", field="platform")
                    number = _opt_int(value)
                    if number is None or number <= 0:
                        raise error("validation_error", field="platform")
                    params[key] = number
            elif key == "hours":
                if value is None or value == "":
                    params[key] = None
                else:
                    if isinstance(value, bool) or not isinstance(value, int):
                        raise error("validation_error", field="hours")
                    if value < 0 or value > 100000:
                        raise error("validation_error", field="hours")
                    params[key] = value
            elif key == "minutes":
                if value is None or value == "":
                    params[key] = None
                else:
                    if isinstance(value, bool) or not isinstance(value, int):
                        raise error("validation_error", field="minutes")
                    if value < 0 or value > 59:
                        raise error("validation_error", field="minutes")
                    params[key] = value
        return {"operation": operation, "params": params}

    return {"operation": "remove", "params": {}}


def parse_log_edit(payload: dict) -> dict:
    if not isinstance(payload, dict):
        raise error("write_failed", status=502)
    game_log = payload.get("game_log") if isinstance(payload.get("game_log"), dict) else {}
    raw_playthroughs = payload.get("playthroughs") if isinstance(payload.get("playthroughs"), list) else []
    playthroughs = [item for item in raw_playthroughs if isinstance(item, dict)]
    first = playthroughs[0] if playthroughs else {}

    log_id = _opt_int(game_log.get("id"))
    if log_id is not None and log_id <= 0:
        log_id = None
    ids = []
    for item in playthroughs:
        ident = _opt_int(item.get("id"))
        if ident is not None and ident > 0:
            ids.append(ident)
    playthrough_id = ids[0] if ids else None
    play_dates = [dict(entry) for entry in (first.get("play_dates") or []) if isinstance(entry, dict)]
    playthrough = {
        "id": playthrough_id,
        "title": str(first.get("title") or "Log"),
        "rating": _opt_int(first.get("rating")),
        "review": str(first.get("review") or ""),
        "review_spoilers": _bool(first.get("review_spoilers")),
        "platform": _opt_int(first.get("platform")),
        "start_date": str(first.get("start_date") or ""),
        "finish_date": str(first.get("finish_date") or ""),
        "hours_played": _opt_int(first.get("hours_played")),
        "mins_played": _opt_int(first.get("mins_played")),
    }
    status = game_log.get("status")
    return {
        "exists": bool(log_id is not None or ids),
        "log_id": log_id,
        "playthrough_id": playthrough_id,
        "playthrough_ids": ids,
        "status": status if isinstance(status, str) and status else None,
        "flags": {
            "is_play": _bool(game_log.get("is_play")),
            "is_playing": _bool(game_log.get("is_playing")),
            "is_backlog": _bool(game_log.get("is_backlog")),
            "is_wishlist": _bool(game_log.get("is_wishlist")),
        },
        "game_liked": _bool(game_log.get("game_liked")),
        "playthrough": playthrough,
        "play_dates": play_dates,
        "raw_log": dict(game_log),
        "raw_playthroughs": [dict(item) for item in playthroughs],
    }


def _flat(value) -> str:
    if value is None:
        return ""
    if isinstance(value, bool):
        return "true" if value else "false"
    return str(value)


def build_log_form(current: dict, game_id: str, operation: str, params: dict) -> dict[str, str]:
    if operation == "remove":
        raise error("validation_error", field="operation")
    current = current if isinstance(current, dict) else {}
    flags = current.get("flags") if isinstance(current.get("flags"), dict) else {}
    flag_values = {
        "is_play": _bool(flags.get("is_play")),
        "is_playing": _bool(flags.get("is_playing")),
        "is_backlog": _bool(flags.get("is_backlog")),
        "is_wishlist": _bool(flags.get("is_wishlist")),
    }
    status = current.get("status") if isinstance(current.get("status"), str) else ""
    game_liked = _bool(current.get("game_liked"))
    pt = current.get("playthrough") if isinstance(current.get("playthrough"), dict) else {}
    log_id = current.get("log_id")
    pt_id = current.get("playthrough_id")

    if operation in ("add", "status"):
        info = status_flags(params.get("status"))
        flag_values = dict(info["form"])
        status = params.get("status")
    elif operation == "rate":
        pt = {**pt, "rating": params.get("rating")}
    elif operation == "favorite":
        game_liked = bool(params.get("favorite"))
    elif operation == "fields":
        mapping = {
            "review": "review",
            "reviewSpoilers": "review_spoilers",
            "startDate": "start_date",
            "finishDate": "finish_date",
            "platform": "platform",
            "hours": "hours_played",
            "minutes": "mins_played",
        }
        for key, target in mapping.items():
            if key in params:
                pt = {**pt, target: params[key]}

    form: dict[str, str] = {}
    raw_log = current.get("raw_log") if isinstance(current.get("raw_log"), dict) else {}
    for key, value in raw_log.items():
        if key in ("id", "status", "game_liked", "is_play", "is_playing", "is_backlog", "is_wishlist"):
            continue
        form[f"log[{key}]"] = _flat(value)
    raw_playthroughs = current.get("raw_playthroughs")
    if not isinstance(raw_playthroughs, list):
        raw_playthroughs = []
    date_index = 0
    for index, raw_pt in enumerate(raw_playthroughs):
        if not isinstance(raw_pt, dict):
            continue
        for key, value in raw_pt.items():
            if key == "play_dates":
                continue
            form[f"playthroughs[{index}][{key}]"] = _flat(value)
        for entry in raw_pt.get("play_dates") or []:
            if not isinstance(entry, dict):
                continue
            keys = list(DATE_KEYS)
            for key in entry:
                if key not in keys:
                    keys.append(key)
            for key in keys:
                form[f"dates[-1][{date_index}][{key}]"] = _flat(entry.get(key))
            date_index += 1
    if not raw_playthroughs:
        for index, entry in enumerate(current.get("play_dates") or []):
            if not isinstance(entry, dict):
                continue
            keys = list(DATE_KEYS)
            for key in entry:
                if key not in keys:
                    keys.append(key)
            for key in keys:
                form[f"dates[-1][{index}][{key}]"] = _flat(entry.get(key))

    known = {
        "game_id": str(game_id),
        "modal_type": "full",
        "log[id]": _flat(log_id),
        "log[game_liked]": _flat(game_liked),
        "log[is_play]": _flat(flag_values["is_play"]),
        "log[is_playing]": _flat(flag_values["is_playing"]),
        "log[is_backlog]": _flat(flag_values["is_backlog"]),
        "log[is_wishlist]": _flat(flag_values["is_wishlist"]),
        "log[status]": _flat(status),
        "playthroughs[0][id]": _flat(pt_id if pt_id is not None else -1),
        "playthroughs[0][title]": str(pt.get("title") or "Log"),
        "playthroughs[0][rating]": _flat(pt.get("rating")),
        "playthroughs[0][review]": str(pt.get("review") or ""),
        "playthroughs[0][review_spoilers]": _flat(bool(pt.get("review_spoilers"))),
        "playthroughs[0][platform]": _flat(pt.get("platform")),
        "playthroughs[0][start_date]": _flat(pt.get("start_date")),
        "playthroughs[0][finish_date]": _flat(pt.get("finish_date")),
        "playthroughs[0][hours_played]": _flat(pt.get("hours_played")),
        "playthroughs[0][mins_played]": _flat(pt.get("mins_played")),
    }
    form.update(known)
    defaults = {
        "log[override_cover_id]": "",
        "log[time_source]": "1",
        "playthroughs[0][sync_sessions]": "false",
        "playthroughs[0][is_master]": "false",
        "playthroughs[0][is_replay]": "false",
        "playthroughs[0][edition_id]": "",
        "playthroughs[0][edition_type]": "",
        "playthroughs[0][medium_id]": "",
        "playthroughs[0][played_platform]": "",
        "playthroughs[0][storefront_id]": "",
        "playthroughs[0][hours_finished]": "",
        "playthroughs[0][mins_finished]": "",
        "playthroughs[0][hours_mastered]": "",
        "playthroughs[0][mins_mastered]": "",
    }
    for key, value in defaults.items():
        form.setdefault(key, value)
    return form


def parse_autocomplete(payload: dict) -> list[dict]:
    if not isinstance(payload, dict):
        return []
    raw = payload.get("suggestions")
    if not isinstance(raw, list):
        return []
    seen: set[str] = set()
    out: list[dict] = []
    for item in raw:
        if not isinstance(item, dict):
            continue
        data = item.get("data") if isinstance(item.get("data"), dict) else {}
        ident = _opt_int(data.get("id"))
        if ident is None or ident <= 0:
            continue
        title = data.get("title") or item.get("value")
        if not isinstance(title, str) or not title.strip():
            continue
        key = str(ident)
        if key in seen:
            continue
        seen.add(key)
        slug = data.get("slug") if isinstance(data.get("slug"), str) else ""
        out.append({"id": key, "slug": slug.strip(), "title": title.strip()})
    return out


def patch_local_game(library, game: dict, operation: str, params: dict, *, created_game: dict | None = None):
    slug = str(game.get("slug") or "")
    lookup_slug = slug
    if not lookup_slug and game.get("id") is not None:
        for candidate_slug, candidate in library.games.items():
            if str(candidate.id) == str(game.get("id")):
                lookup_slug = candidate_slug
                break
    if operation == "remove":
        if lookup_slug in library.games:
            library.games.pop(lookup_slug, None)
        library.favorites = [item for item in library.favorites if item != lookup_slug]
        library.counts = recount_library(library)
        return None

    target = library.games.get(lookup_slug)
    if target is None:
        if not slug:
            slug = lookup_slug or str(game.get("id") or "")
            lookup_slug = slug
        title = str(game.get("title") or (created_game or {}).get("title") or slug)
        title_tokens = tokens(title)
        target = Game(
            id=str(game.get("id") or (created_game or {}).get("id") or ""),
            title=title,
            url=str(
                (created_game or {}).get("url") or (f"https://backloggd.com/games/{slug}/" if slug else "")
            ),
            cover=(created_game or {}).get("cover"),
            rating=None,
            favorite=False,
            statuses=[],
            lists=[],
            tokens=title_tokens,
            franchise=franchise(title_tokens),
            hay=search_key(title),
        )
        library.games[slug] = target
        lookup_slug = slug

    if operation in ("add", "status"):
        info = status_flags(params.get("status"))
        target.statuses = list(info["statuses"])
        target.lists = list(info["lists"])
    elif operation == "rate":
        target.rating = params.get("rating")
    elif operation == "favorite":
        value = bool(params.get("favorite"))
        target.favorite = value
        if value and lookup_slug not in library.favorites:
            library.favorites.append(lookup_slug)
        elif not value:
            library.favorites = [item for item in library.favorites if item != lookup_slug]
    elif operation == "fields":
        pass
    library.counts = recount_library(library)
    return target


BASE_URL = "https://backloggd.com"
ACCEPT_JSON = "application/json, text/javascript, */*; q=0.01"
GAME_ID_RE = re.compile(r'\bgame_id=["\'](\d+)["\']')
OG_TITLE_RE = re.compile(
    r'<meta\b[^>]*\bproperty=["\']og:title["\'][^>]*\bcontent=["\']([^"\']+)["\']',
    re.IGNORECASE,
)
H1_RE = re.compile(r"<h1\b[^>]*>(.*?)</h1>", re.IGNORECASE | re.DOTALL)
TAG_RE = re.compile(r"<[^>]+>")


class _AmbiguousError(Exception):
    pass


SIGN_IN_TEXT_RE = re.compile(r'href=["\'][^"\']*sign_in', re.IGNORECASE)
SLUG_RE = re.compile(r"^[A-Za-z0-9._-]+$")


def _auth_expired_response(response) -> bool:
    if response.status in (401, 403):
        return True
    path = urllib.parse.urlsplit(response.url or "").path.lower()
    if "sign_in" in path or "signin" in path:
        return True
    text = (response.text or "")[:50000]
    return bool(SIGN_IN_TEXT_RE.search(text))


def _headers(session: dict) -> dict:
    return {
        "accept": ACCEPT_JSON,
        "x-requested-with": "XMLHttpRequest",
        "x-csrf-token": str(session.get("csrf_token") or ""),
    }


class BackloggdWriter:
    """Authenticated Backloggd log reader/writer."""

    def __init__(self, auth):
        self.auth = auth

    def _client(self):
        return self.auth.client()

    def current_log(self, game_id: str) -> dict:
        url = f"{BASE_URL}/log/edit/{urllib.parse.quote(str(game_id), safe='')}"
        response = self._client().get(
            url,
            headers={"accept": ACCEPT_JSON, "x-requested-with": "XMLHttpRequest"},
        )
        if _auth_expired_response(response):
            raise error("auth_expired", status=401)
        if response.status >= 400:
            raise error("write_failed", status=502)
        try:
            payload = json.loads(response.text)
        except (TypeError, ValueError):
            raise error("write_failed", status=502) from None
        return parse_log_edit(payload)

    def _game_page(self, slug: str) -> dict:
        if not SLUG_RE.fullmatch(slug or "") or ".." in (slug or ""):
            raise error("validation_error", status=400, field="slug")
        response = self._client().get(f"{BASE_URL}/games/{urllib.parse.quote(slug, safe='')}/")
        if _auth_expired_response(response):
            raise error("auth_expired", status=401)
        if response.status == 404:
            raise error("game_not_found", status=404, query=slug)
        if response.status >= 400:
            raise error("write_failed", status=502)
        text = response.text or ""
        id_match = GAME_ID_RE.search(text)
        if not id_match:
            raise error("game_not_found", status=404, query=slug)
        title = ""
        og_match = OG_TITLE_RE.search(text)
        if og_match:
            title = html_lib.unescape(og_match.group(1))
        if not title:
            h1_match = H1_RE.search(text)
            if h1_match:
                title = html_lib.unescape(TAG_RE.sub("", h1_match.group(1)))
        title = re.sub(r"\s*[\(\|·•].*$", "", title).strip() or slug
        return {"id": id_match.group(1), "slug": slug, "title": title}

    def resolve_game(self, query: str, *, slug: str | None = None, game_id: str | None = None) -> dict:
        query = (query or "").strip()
        slug = (slug or "").strip()
        if game_id is not None and str(game_id).strip():
            ident = str(game_id).strip()
            if not ident.isdigit():
                raise error("validation_error", status=400, field="gameId")
            return {"id": ident, "slug": slug, "title": query or slug or ident}
        if slug and (not SLUG_RE.fullmatch(slug) or ".." in slug):
            raise error("validation_error", status=400, field="slug")
        lookup = query or slug
        if not lookup:
            raise error("validation_error", field="game")
        url = f"{BASE_URL}/autocomplete?query={urllib.parse.quote(lookup, safe='')}"
        response = self._client().get(
            url,
            headers={"accept": ACCEPT_JSON, "x-requested-with": "XMLHttpRequest"},
        )
        if _auth_expired_response(response):
            raise error("auth_expired", status=401)
        if response.status >= 400:
            raise error("write_failed", status=502)
        try:
            payload = json.loads(response.text)
        except (TypeError, ValueError):
            raise error("write_failed", status=502) from None
        candidates = parse_autocomplete(payload)
        if slug:
            for candidate in candidates:
                if candidate["slug"].casefold() == slug.casefold():
                    return candidate
            return self._game_page(slug)
        if query:
            exact = [c for c in candidates if c["title"].casefold() == query.casefold()]
            if len(exact) == 1:
                return exact[0]
            if len(exact) > 1:
                names = ", ".join(item["title"] for item in exact[:5])
                raise error(
                    "game_ambiguous",
                    status=400,
                    query=query,
                    names=names,
                    candidates=exact,
                )
        if len(candidates) == 1:
            return candidates[0]
        if len(candidates) > 1:
            names = ", ".join(item["title"] for item in candidates[:5])
            raise error(
                "game_ambiguous",
                status=400,
                query=query,
                names=names,
                candidates=candidates,
            )
        raise error("game_not_found", status=404, query=lookup)

    def _request(self, method: str, url: str, data=None, state=None):
        state = state if state is not None else {"refreshed": False}
        client = self._client()
        while True:
            session = self.auth.require_session()
            headers = _headers(session)
            try:
                if method == "POST":
                    response = client.post(url, data=data, headers=headers)
                elif method == "DELETE":
                    response = client.delete(url, headers=headers)
                else:
                    response = client.get(url, headers=headers)
            except PluginError as exc:
                if exc.code == "network_error":
                    raise _AmbiguousError() from exc
                raise
            except (OSError, TimeoutError) as exc:
                raise _AmbiguousError() from exc
            if response.status in (401, 422) and not state.get("refreshed"):
                state["refreshed"] = True
                self.auth.refresh_csrf()
                continue
            if response.status >= 500:
                raise _AmbiguousError()
            return response

    @staticmethod
    def _applied(log: dict, operation: str, params: dict) -> bool:
        if operation == "remove":
            return not (log.get("playthrough_ids") or [])
        if operation in ("add", "status"):
            expected = status_flags(params.get("status"))
            flags = log.get("flags") or {}
            return log.get("status") == params.get("status") and all(
                bool(flags.get(key)) == bool(value) for key, value in expected["form"].items()
            )
        if operation == "rate":
            playthrough = log.get("playthrough") or {}
            return playthrough.get("rating") == params.get("rating")
        if operation == "favorite":
            return bool(log.get("game_liked")) == bool(params.get("favorite"))
        if operation == "fields":
            playthrough = log.get("playthrough") or {}
            mapping = {
                "review": "review",
                "reviewSpoilers": "review_spoilers",
                "startDate": "start_date",
                "finishDate": "finish_date",
                "platform": "platform",
                "hours": "hours_played",
                "minutes": "mins_played",
            }
            for key, target in mapping.items():
                if key not in params:
                    continue
                expected = params[key]
                actual = playthrough.get(target)
                if target == "review_spoilers":
                    actual = bool(actual)
                    expected = bool(expected)
                if actual != expected:
                    return False
            return True
        return False

    def _status_error(self, response):
        if response.status == 429:
            raise error("rate_limited", status=429)
        if response.status in (401, 403):
            raise error("auth_expired", status=401)
        raise error("write_failed", status=502)

    def _readback_after_ambiguous(self, game_id: str) -> dict:
        try:
            return self.current_log(game_id)
        except PluginError:
            raise error("write_unconfirmed", status=502) from None

    def _refresh_after_success(self, game_id: str):
        try:
            return self.current_log(game_id)
        except PluginError:
            return None

    def apply(self, operation: str, params: dict, game: dict) -> dict:
        self.auth.require_session()
        current = self.current_log(game["id"])
        state = {"refreshed": False}
        if operation == "remove":
            ids = list(current.get("playthrough_ids") or [])
            if not ids:
                raise error("log_missing", status=409)
            try:
                for playthrough_id in ids:
                    response = self._request(
                        "DELETE",
                        f"{BASE_URL}/playthrough/{int(playthrough_id)}",
                        state=state,
                    )
                    if response.status == 404:
                        continue
                    if response.status >= 400:
                        self._status_error(response)
            except _AmbiguousError:
                refreshed = self._readback_after_ambiguous(game["id"])
                if not (refreshed.get("playthrough_ids") or []):
                    return {"game": game, "removed": True, "log": refreshed}
                raise error("write_unconfirmed", status=502) from None
            except PluginError:
                refreshed = self._readback_after_success(game["id"])
                if refreshed is not None and not (refreshed.get("playthrough_ids") or []):
                    return {"game": game, "removed": True, "log": refreshed}
                raise
            refreshed = self._refresh_after_success(game["id"])
            if refreshed is not None and (refreshed.get("playthrough_ids") or []):
                raise error("write_failed", status=502)
            return {"game": game, "removed": True, "log": refreshed}

        if operation not in ("add", "status") and not current.get("exists"):
            raise error("log_missing", status=409)
        form = build_log_form(current, str(game["id"]), operation, params)
        url = f"{BASE_URL}/api/user/{self.auth.user_id()}/log/{urllib.parse.quote(str(game['id']), safe='')}"
        try:
            response = self._request("POST", url, data=form, state=state)
            if response.status >= 400:
                self._status_error(response)
        except _AmbiguousError:
            refreshed = self._readback_after_ambiguous(game["id"])
            if self._applied(refreshed, operation, params):
                return {"game": game, "log": refreshed, "applied": True}
            raise error("write_unconfirmed", status=502) from None
        refreshed = self._refresh_after_success(game["id"])
        return {"game": game, "log": refreshed, "applied": True}


__all__ = [
    "FIELD_KEYS",
    "OPERATIONS",
    "WRITE_STATUSES",
    "BackloggdWriter",
    "build_log_form",
    "normalize_operation",
    "parse_autocomplete",
    "parse_log_edit",
    "patch_local_game",
    "status_flags",
]
