"""Shared operations for the /games chat command and Hermes agent tools.

Both surfaces resolve the same locale, validate the same filters and mutate
through the same ``Service`` methods, so an agent tool and a chat subcommand
can never drift apart.
"""

from __future__ import annotations

from . import i18n
from .constants import SECTION_IDS, SORT_MODES
from .errors import error
from .library import LibraryIndex

SUGGEST_SOURCES = ("backlog", "wishlist", "both")
CHAT_ALIASES: dict[str, str] = {
    "?": "help",
    "статус": "status",
    "помощь": "help",
    "справка": "help",
    "синхронизация": "sync",
    "язык": "lang",
    "топ": "top",
    "посоветуй": "suggest",
    "предложи": "suggest",
    "играю": "playing",
    "прохожу": "playing",
    "бэклог": "backlog",
    "желания": "wishlist",
    "вишлист": "wishlist",
    "пройдено": "completed",
    "завершено": "completed",
    "брошено": "dropped",
    "аккаунт": "setup",
}


def resolve_chat_command(word: str) -> str:
    """Map a chat subcommand word (English or Russian alias) to its canonical name."""
    lowered = str(word or "").strip().lower()
    return CHAT_ALIASES.get(lowered, lowered)


def active_locale(service, fallback: str = "en") -> str:
    """The locale for chat/tool replies: explicit chat locale, then client locale."""
    state = {}
    if service is not None:
        try:
            state = service.state_store.read({})
        except Exception:  # noqa: BLE001 - locale lookup must never shadow the real error
            state = {}
    if not isinstance(state, dict):
        state = {}
    return i18n.resolve(state.get("chat_locale") or state.get("client_locale") or fallback)


def game_row(game) -> dict:
    return {
        "slug": game.slug,
        "id": game.id,
        "title": game.title,
        "url": game.url,
        "cover": game.cover,
        "rating": game.rating,
        "favorite": game.favorite,
        "statuses": list(game.statuses),
        "lists": list(game.lists),
        "franchise": game.franchise,
    }


def _int_arg(value, field: str, *, default=None, lo: int | None = None, hi: int | None = None):
    if value is None or value == "":
        return default
    if isinstance(value, bool):
        raise error("validation_error", field=field)
    try:
        number = int(value)
    except (TypeError, ValueError):
        raise error("validation_error", field=field) from None
    if lo is not None and number < lo:
        raise error("validation_error", field=field)
    if hi is not None and number > hi:
        raise error("validation_error", field=field)
    return number


def status(service) -> dict:
    """Compact account, library and sync status for chat and agent tools."""
    health = service.health()
    sync = service.sync_status()
    stale = False
    if health.get("has_library"):
        config = service.get_config()
        hours = max(1, int(config["data"]["staleAfterHours"]))
        stale = service._is_stale(health.get("synced_at"), hours)
    return {**health, "stale": stale, "sync": sync}


def list_games(
    service,
    *,
    query: str = "",
    section: str = "all",
    rating=None,
    favorites: bool = False,
    sort: str = "played",
    limit=20,
    offset=0,
) -> dict:
    section_value = str(section or "all").strip().lower()
    if section_value not in SECTION_IDS:
        raise error("validation_error", field="section")
    sort_value = str(sort or "played").strip().lower()
    if sort_value not in SORT_MODES:
        raise error("validation_error", field="sort")
    rating_value = None
    if rating not in (None, ""):
        rating_value = _int_arg(rating, "rating", lo=-1, hi=10)
    limit_value = _int_arg(limit, "limit", default=20, lo=1, hi=50)
    offset_value = _int_arg(offset, "offset", default=0, lo=0)
    return service.games(
        {
            "section": section_value,
            "rating": rating_value,
            "favorites": bool(favorites),
            "q": str(query or "").strip(),
            "sort": sort_value,
            "limit": limit_value,
            "offset": offset_value,
        }
    )


def find_game(service, query):
    """Resolve a slug, id, profile URL slug, exact title or unique title substring."""
    library = service._require_library()
    wanted = str(query or "").strip()
    if not wanted:
        raise error("validation_error", field="game")
    token = wanted.rstrip("/").rsplit("/", 1)[-1].lower()
    for slug, game in library.games.items():
        if slug.lower() in (token, wanted.lower()):
            return game
    for game in library.games.values():
        if str(game.id) == wanted:
            return game
    folded = wanted.casefold()
    for game in library.games.values():
        if (game.title or "").strip().casefold() == folded:
            return game
    items, _total = LibraryIndex(library).query(q=wanted, limit=50)
    if not items:
        raise error("game_not_found", status=404, query=wanted)
    if len(items) > 1:
        names = ", ".join(game.title for game in items[:5])
        if len(items) > 5:
            names += ", …"
        raise error(
            "game_ambiguous",
            query=wanted,
            names=names,
            candidates=[game.title for game in items[:10]],
        )
    return items[0]


def game_detail(service, query) -> dict:
    game = find_game(service, query)
    return service.game(game.slug)


def top(service, limit=5) -> list[dict]:
    limit_value = _int_arg(limit, "limit", default=5, lo=1, hi=50)
    library = service._require_library()
    rated = sorted(
        (game for game in library.games.values() if game.rating is not None),
        key=lambda game: (-game.rating, (game.title or "").lower(), game.id),
    )[:limit_value]
    return [game_row(game) for game in rated]


def suggest(service, source=None, limit=None) -> dict:
    source_value = None
    if source not in (None, ""):
        source_value = str(source).strip().lower()
        if source_value not in SUGGEST_SOURCES:
            raise error("validation_error", field="source")
    limit_value = None
    if limit not in (None, ""):
        limit_value = _int_arg(limit, "limit", default=5, lo=1, hi=10)
    result = service.suggest(source=source_value, limit=limit_value)
    config = service.get_config()
    return {
        "source": source_value or config["suggest"]["source"],
        "items": result["items"],
    }


def resolve_language(code: str) -> str | None:
    candidate = str(code or "").strip().lower().replace("_", "-")
    if not candidate:
        return None
    if candidate in i18n.SUPPORTED_LOCALES:
        return i18n.resolve(candidate)
    if candidate.startswith("zh-hant") or candidate in ("zh-tw", "zh-hk", "zh-mo"):
        return "zh-hant"
    if candidate.startswith("zh-hans"):
        return "zh"
    base = candidate.split("-", 1)[0]
    if base in i18n.SUPPORTED_LOCALES:
        return base
    return None


def set_language(service, code: str) -> str:
    resolved = resolve_language(code)
    if resolved is None:
        raise error("validation_error", field="locale")
    service.state_store.update({}, lambda state: {**state, "chat_locale": resolved})
    return resolved


def setup_account(service, value: str) -> dict:
    wanted = str(value or "").strip()
    if not wanted:
        raise error("validation_error", field="value")
    info = service.set_account(wanted)
    service.start_sync()
    return info


def start_sync(service) -> dict:
    return service.start_sync()


def write_game(
    service,
    operation,
    game=None,
    fields=None,
    *,
    slug=None,
    game_id=None,
    source="tool",
) -> dict:
    return service.submit_bot_write(
        operation,
        game,
        fields,
        slug=slug,
        game_id=game_id,
        source=source,
    )


def approve_pending(service, pending_id) -> dict:
    return service.approve_pending(pending_id)


def reject_pending(service, pending_id) -> dict:
    return service.reject_pending(pending_id)


def pending_list(service) -> dict:
    return service.list_pending()


def auth_status(service) -> dict:
    return service.auth_status()


__all__ = [
    "CHAT_ALIASES",
    "SUGGEST_SOURCES",
    "active_locale",
    "approve_pending",
    "auth_status",
    "find_game",
    "game_detail",
    "game_row",
    "list_games",
    "pending_list",
    "reject_pending",
    "resolve_chat_command",
    "resolve_language",
    "set_language",
    "setup_account",
    "start_sync",
    "status",
    "suggest",
    "top",
    "write_game",
]
