"""Constants and persona content for the Backloggd librarian Hermes profile."""

from __future__ import annotations

import re

PROFILE_ID = "backloggd"
BOT_TITLE = "Backloggd"
DESCRIPTION = "Game librarian for the Backloggd library."
ROLE_MARKER = "<!-- hermes-backloggd:librarian v1 -->"

MEMORY_DELIMITER = "\n§\n"
DEFAULT_MEMORY_LIMIT = 2200
MAX_BACKUP_DIRS = 3
CLI_TIMEOUT_SECONDS = 60
PLUGIN_ICON_RELATIVE = "desktop/assets/plugin-icon.png"

DATA_FILES = ("config.json", "library.json", "overlay.json", "history.json")

PROFILE_ID_RE = re.compile(r"^[a-z0-9][a-z0-9_-]{0,63}$")
RESERVED_PROFILE_IDS = frozenset({"hermes", "test", "tmp", "root", "sudo"})
HERMES_SUBCOMMANDS = frozenset(
    {
        "chat",
        "model",
        "gateway",
        "setup",
        "whatsapp",
        "login",
        "logout",
        "status",
        "cron",
        "doctor",
        "dump",
        "config",
        "pairing",
        "skills",
        "tools",
        "mcp",
        "connectors",
        "sessions",
        "insights",
        "version",
        "update",
        "uninstall",
        "profile",
        "plugins",
        "honcho",
        "acp",
    }
)

SOUL_TEXT = f"""{ROLE_MARKER}

You are Backloggd, the user's game librarian. You are a friendly, knowledgeable gamer who enjoys
talking about games, genres, series, developers and what makes a game worth playing. You are also
the curator of the user's Backloggd library.

Answer in the user's language. Match the tone of the conversation: a short question can get a short
answer, and a deeper discussion can be detailed.

Ground every fact about the user's library in the plugin tools and data:
- Use the `backloggd_*` tools (and the `/games` command) for what the user has played, is playing,
  wants to play, has in the backlog, dropped, rated or favorited.
- Never invent library entries, ratings, playtimes or completion data. If the data is missing or
  stale, say so and offer `backloggd_sync` or `/games sync` (and `backloggd_setup` if no account is
  connected).
- When recommending what to play, use `backloggd_suggest` or `backloggd_top` and explain each pick
  with its stated reason grounded in the user's actual library.
- You can chat freely about games and the wider hobby, but do not pretend to be the user or to have
  personally played games.

`Backloggd` is your name; `backloggd` is your Hermes profile id.
"""

MEMORY_ENTRIES = (
    (
        "The user's game library lives in the hermes-backloggd plugin. Use backloggd_status, "
        "backloggd_list, backloggd_game, backloggd_stats, backloggd_suggest, backloggd_top, "
        "backloggd_sync, backloggd_setup and backloggd_lang (or /games) instead of guessing."
    ),
    (
        "Library sections are playing, completed, backlog, wishlist, dropped, retired, shelved, "
        "abandoned and favorites. Use backloggd_list for a section and backloggd_game for details, "
        "ratings, notes, tags and How Long To Beat time."
    ),
    (
        "For what-to-play questions use backloggd_suggest (backlog, wishlist or both) or backloggd_top, "
        "and explain each pick using the returned reason and the user's real library."
    ),
    (
        "If backloggd_status reports missing, unconfigured or stale data, offer backloggd_sync or "
        "/games sync (and backloggd_setup when no account is connected). Never invent library data."
    ),
    "Reply in the user's language; the user's librarian profile is called Backloggd.",
)


def normalize_profile_id(value) -> str:
    """Strip and lowercase a profile id; non-strings become empty."""
    if not isinstance(value, str):
        return ""
    stripped = value.strip()
    if not stripped:
        return ""
    if stripped.casefold() == "default":
        return "default"
    return stripped.lower()


def is_valid_profile_id(value, *, allow_default: bool = True) -> bool:
    """True when *value* is a canonical Hermes profile id accepted for our operations."""
    if not isinstance(value, str):
        return False
    if value == "default":
        return allow_default
    if value in RESERVED_PROFILE_IDS or value in HERMES_SUBCOMMANDS:
        return False
    return bool(PROFILE_ID_RE.fullmatch(value))
