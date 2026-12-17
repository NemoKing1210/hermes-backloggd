"""Hermes agent tools for reading the local Backloggd library.

Tools share the same actions layer as the ``/games`` chat command. Handlers
accept ``(args, **kwargs)``, always return JSON strings and never raise; a
failure carries a structured ``code``, ``params`` and localized ``message``.
"""

from __future__ import annotations

import json
import logging
from collections.abc import Callable

from . import actions, i18n, writes
from .constants import SECTION_IDS, SORT_MODES
from .errors import PluginError, error, short_reason

logger = logging.getLogger(__name__)

TOOLSET = "backloggd"

_LIST_SECTION_PARAM = {
    "type": "string",
    "enum": list(SECTION_IDS),
    "description": "Library section such as all, playing, completed, backlog, wishlist or favorites.",
}

_LIST_SORT_PARAM = {
    "type": "string",
    "enum": list(SORT_MODES),
    "description": "Sort order: played, rating, title, status, favorites, series or shuffle.",
}

_GAME_QUERY_PARAM = {
    "type": "string",
    "description": "Game slug, id, exact title, or a unique part of its title.",
}

TOOL_SCHEMAS: tuple[dict, ...] = (
    {
        "name": "backloggd_status",
        "description": (
            "Show the Backloggd account, library size, last sync time, staleness and whether a "
            "sync is running. Use this before answering questions about the user's shelved games "
            "or when synchronization may be needed."
        ),
        "parameters": {"type": "object", "properties": {}, "required": []},
    },
    {
        "name": "backloggd_list",
        "description": (
            "List or search games in the user's Backloggd library, optionally filtered by section, "
            "rating, favorites and sorted. Returns paged game rows with slug, title, rating, "
            "statuses, lists and favorite flag."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "query": {
                    "type": "string",
                    "description": "Optional case-insensitive title search.",
                },
                "section": _LIST_SECTION_PARAM,
                "rating": {
                    "type": "integer",
                    "minimum": -1,
                    "maximum": 10,
                    "description": "Rating 1-10 to filter by; -1 means unrated.",
                },
                "favorites": {
                    "type": "boolean",
                    "description": "Only favorites when true.",
                },
                "sort": _LIST_SORT_PARAM,
                "limit": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 50,
                    "description": "Page size. Defaults to 20.",
                },
                "offset": {
                    "type": "integer",
                    "minimum": 0,
                    "description": "Number of matching games to skip. Defaults to 0.",
                },
            },
            "required": [],
        },
    },
    {
        "name": "backloggd_game",
        "description": (
            "Look up one game in the user's library by slug, id, exact title, or unique title "
            "substring, including its rating, statuses, lists and series entries. If several games "
            "match, ask the user which one they meant."
        ),
        "parameters": {
            "type": "object",
            "properties": {"query": _GAME_QUERY_PARAM},
            "required": ["query"],
        },
    },
    {
        "name": "backloggd_stats",
        "description": (
            "Summarise the user's library statistics: totals, rated/unrated split, average rating, "
            "status mix, rating bands and histogram, top genres, series completion, playtime "
            "lengths and top-rated/recent games."
        ),
        "parameters": {"type": "object", "properties": {}, "required": []},
    },
    {
        "name": "backloggd_suggest",
        "description": (
            "Suggest what to play next from the backlog, wishlist or both, with a reason for each "
            "pick. Use for questions like 'what should I play next?'."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "source": {
                    "type": "string",
                    "enum": list(actions.SUGGEST_SOURCES),
                    "description": "Where picks may come from: backlog, wishlist or both.",
                },
                "limit": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 10,
                    "description": "How many picks to return. Defaults to 5.",
                },
            },
            "required": [],
        },
    },
    {
        "name": "backloggd_top",
        "description": "Return the user's highest-rated games in descending rating order.",
        "parameters": {
            "type": "object",
            "properties": {
                "limit": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 20,
                    "description": "How many games to return. Defaults to 5.",
                }
            },
            "required": [],
        },
    },
    {
        "name": "backloggd_sync",
        "description": (
            "Start a background sync that re-reads the user's public Backloggd profile. Returns "
            "the current sync status; use backloggd_status to poll progress."
        ),
        "parameters": {"type": "object", "properties": {}, "required": []},
    },
    {
        "name": "backloggd_setup",
        "description": (
            "Connect a Backloggd profile by nickname or profile URL and start the first sync. "
            "Ask the user for their nickname or profile link before calling."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "value": {
                    "type": "string",
                    "description": "Backloggd nickname, @nickname, or https://backloggd.com/u/<name> link.",
                }
            },
            "required": ["value"],
        },
    },
    {
        "name": "backloggd_lang",
        "description": (
            "Set the language used for chat replies and tool messages from a supported locale "
            "code such as en, ru, de, ja or ar."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "locale": {
                    "type": "string",
                    "description": "Supported locale code, e.g. en, ru, es, de, fr, ar.",
                }
            },
            "required": ["locale"],
        },
    },
    {
        "name": "backloggd_log",
        "description": (
            "Add or change a real Backloggd library log: set status (add/status), rating, favorite "
            "flag, review/dates/platform/time fields, or remove a log. Requires a connected "
            "Backloggd session. When bot confirmation is enabled, returns a pending operation to "
            "confirm through backloggd_pending."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "operation": {
                    "type": "string",
                    "enum": list(writes.OPERATIONS),
                    "description": "Operation: add, status, rate, favorite, fields or remove.",
                },
                "game": {
                    "type": "string",
                    "description": "Game slug, id, exact title, or unique part of its title.",
                },
                "slug": {"type": "string", "description": "Explicit Backloggd game slug."},
                "gameId": {"type": "string", "description": "Explicit numeric Backloggd game id."},
                "status": {
                    "type": "string",
                    "enum": list(writes.WRITE_STATUSES),
                    "description": "Shelf status for add/status operations.",
                },
                "rating": {
                    "type": ["integer", "null"],
                    "minimum": 1,
                    "maximum": 10,
                    "description": "Rating 1-10 for rate; null clears the rating.",
                },
                "favorite": {"type": "boolean", "description": "Favorite flag for favorite."},
                "review": {"type": "string", "description": "Review text for fields."},
                "reviewSpoilers": {"type": "boolean", "description": "Spoiler flag for fields."},
                "startDate": {"type": "string", "description": "Start date YYYY-MM-DD for fields."},
                "finishDate": {"type": "string", "description": "Finish date YYYY-MM-DD for fields."},
                "platform": {"type": "integer", "description": "Backloggd platform id for fields."},
                "hours": {"type": "integer", "description": "Hours played for fields."},
                "minutes": {"type": "integer", "description": "Minutes played for fields."},
            },
            "required": ["operation"],
        },
    },
    {
        "name": "backloggd_pending",
        "description": (
            "List, approve or reject pending Backloggd write operations created when bot "
            "confirmation is enabled."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "action": {
                    "type": "string",
                    "enum": ["list", "approve", "reject"],
                    "description": "What to do with pending operations.",
                },
                "id": {"type": "string", "description": "Pending operation id for approve/reject."},
            },
            "required": ["action"],
        },
    },
)


def _dump(payload: dict) -> str:
    return json.dumps(payload, ensure_ascii=False)


def _failure(exc: PluginError, locale: str) -> str:
    message = i18n.translate(f"errors.{exc.code}", locale, **exc.params)
    return _dump(
        {
            "ok": False,
            "error": {"code": exc.code, "params": exc.params, "message": message},
        }
    )


def _int_arg(args: dict, key: str, default: int, lo: int, hi: int) -> int:
    if key not in args or args[key] is None:
        return default
    value = args[key]
    if isinstance(value, bool):
        raise error("validation_error", field=key)
    try:
        number = int(value)
    except (TypeError, ValueError):
        raise error("validation_error", field=key) from None
    if number < lo or number > hi:
        raise error("validation_error", field=key)
    return number


def _bool_arg(args: dict, key: str, default: bool) -> bool:
    if key not in args or args[key] is None:
        return default
    value = args[key]
    if not isinstance(value, bool):
        raise error("validation_error", field=key)
    return value


def _str_arg(args: dict, key: str) -> str:
    value = args.get(key)
    return value.strip() if isinstance(value, str) else ""


def _compact_stats(data: dict) -> dict:
    return {
        "synced_at": data.get("synced_at"),
        "account": data.get("account"),
        "totals": data.get("totals"),
        "status_partition": data.get("status_partition"),
        "rating_bands": data.get("rating_bands"),
        "rating_histogram": data.get("rating_histogram"),
        "genres": (data.get("genres") or [])[:15],
        "series": (data.get("series") or [])[:15],
        "top_games": data.get("top_games"),
        "recent": data.get("recent"),
        "lengths": data.get("lengths"),
        "years": (data.get("years") or [])[:15],
        "coverage": data.get("coverage"),
    }


def build_handlers(service_factory: Callable[[], object] | None = None) -> dict[str, Callable]:
    """Build tool handlers; tests pass a factory returning a prepared Service."""

    def _service():
        if service_factory is not None:
            return service_factory()
        from .service import get_service

        return get_service()

    def _handler(name: str):
        def run(args: dict | None = None, **kwargs) -> str:
            del kwargs
            payload = args if isinstance(args, dict) else {}
            service = None
            try:
                service = _service()
                if name == "backloggd_status":
                    return _dump(
                        {"ok": True, **actions.status(service), "auth": actions.auth_status(service)}
                    )

                if name == "backloggd_list":
                    result = actions.list_games(
                        service,
                        query=_str_arg(payload, "query"),
                        section=_str_arg(payload, "section") or "all",
                        rating=payload.get("rating"),
                        favorites=_bool_arg(payload, "favorites", False),
                        sort=_str_arg(payload, "sort") or "played",
                        limit=_int_arg(payload, "limit", 20, 1, 50),
                        offset=_int_arg(payload, "offset", 0, 0, 1_000_000),
                    )
                    return _dump({"ok": True, **result})

                if name == "backloggd_game":
                    detail = actions.game_detail(service, _str_arg(payload, "query"))
                    return _dump({"ok": True, **detail})

                if name == "backloggd_stats":
                    return _dump({"ok": True, **_compact_stats(service.stats())})

                if name == "backloggd_suggest":
                    source = _str_arg(payload, "source") or None
                    limit = _int_arg(payload, "limit", 5, 1, 10)
                    result = actions.suggest(service, source=source, limit=limit)
                    return _dump(
                        {
                            "ok": True,
                            "source": result["source"],
                            "items": result["items"],
                        }
                    )

                if name == "backloggd_top":
                    limit = _int_arg(payload, "limit", 5, 1, 20)
                    return _dump({"ok": True, "games": actions.top(service, limit=limit)})

                if name == "backloggd_sync":
                    return _dump({"ok": True, "sync": actions.start_sync(service)})

                if name == "backloggd_setup":
                    info = actions.setup_account(service, _str_arg(payload, "value"))
                    return _dump(
                        {
                            "ok": True,
                            "username": info.get("username"),
                            "account": info,
                            "sync": service.sync_status(),
                        }
                    )

                if name == "backloggd_lang":
                    resolved = actions.set_language(service, _str_arg(payload, "locale"))
                    return _dump({"ok": True, "locale": resolved})

                if name == "backloggd_log":
                    operation = _str_arg(payload, "operation")
                    fields: dict = {}
                    if operation in ("add", "status"):
                        fields = {"status": _str_arg(payload, "status")}
                    elif operation == "rate":
                        if "rating" not in payload:
                            raise error("validation_error", field="rating")
                        fields = {"rating": payload.get("rating")}
                    elif operation == "favorite":
                        if "favorite" not in payload or not isinstance(payload.get("favorite"), bool):
                            raise error("validation_error", field="favorite")
                        fields = {"favorite": payload.get("favorite")}
                    elif operation == "fields":
                        for key in writes.FIELD_KEYS:
                            if key in payload:
                                fields[key] = payload.get(key)
                    elif operation == "remove":
                        fields = {}
                    result = actions.write_game(
                        service,
                        operation,
                        _str_arg(payload, "game") or None,
                        fields,
                        slug=_str_arg(payload, "slug") or None,
                        game_id=_str_arg(payload, "gameId") or None,
                    )
                    pending = result.get("pending") if isinstance(result, dict) else None
                    if isinstance(pending, dict):
                        game = pending.get("game") if isinstance(pending.get("game"), dict) else {}
                        message = i18n.translate(
                            "tools.pending_created",
                            actions.active_locale(service),
                            operation=pending.get("operation", ""),
                            game=game.get("title") or game.get("slug") or "",
                        )
                        return _dump({"ok": True, "pending": pending, "message": message})
                    return _dump({"ok": True, **result})

                if name == "backloggd_pending":
                    action = _str_arg(payload, "action")
                    if action == "list":
                        return _dump({"ok": True, **actions.pending_list(service)})
                    pending_id = _str_arg(payload, "id")
                    if not pending_id:
                        raise error("validation_error", field="id")
                    if action == "approve":
                        return _dump(
                            {"ok": True, "item": actions.approve_pending(service, pending_id)}
                        )
                    if action == "reject":
                        return _dump(
                            {"ok": True, "item": actions.reject_pending(service, pending_id)}
                        )
                    raise error("validation_error", field="action")

                raise error("unknown", status=500)
            except PluginError as exc:
                return _failure(exc, actions.active_locale(service))
            except OSError as exc:
                logger.exception("hermes-backloggd tool %s failed to access storage", name)
                return _failure(
                    error("storage_error", status=500, reason=short_reason(exc)),
                    actions.active_locale(service),
                )
            except Exception:  # tool handlers must never raise
                logger.exception("hermes-backloggd tool %s failed", name)
                return _failure(error("unknown", status=500), actions.active_locale(service))

        return run

    return {schema["name"]: _handler(schema["name"]) for schema in TOOL_SCHEMAS}


def register_tools(ctx) -> None:
    """Register every Backloggd tool when the Hermes context supports tools."""
    if not hasattr(ctx, "register_tool"):
        return
    handlers = build_handlers()
    for schema in TOOL_SCHEMAS:
        ctx.register_tool(
            name=schema["name"],
            toolset=TOOLSET,
            schema=schema,
            handler=handlers[schema["name"]],
        )


__all__ = ["TOOLSET", "TOOL_SCHEMAS", "build_handlers", "register_tools"]
