"""Structured, language-neutral errors.

The wire payload is ``{"code", "params", "detail"}``: the UI localizes by
``code``; ``detail`` is an English fallback for logs and older clients.
"""

from __future__ import annotations

DETAILS: dict[str, str] = {
    "not_configured": "No Backloggd account is configured",
    "invalid_username": "Invalid Backloggd username or profile link",
    "profile_not_found": "Profile not found",
    "profile_private": "Profile is private",
    "anubis_failed": "Backloggd access challenge could not be solved",
    "network_error": "Network request failed",
    "rate_limited": "Rate limited by the service",
    "parse_error": "Could not parse the Backloggd page",
    "sync_in_progress": "A sync is already running",
    "sync_cancelled": "Sync was cancelled",
    "cache_missing": "Cache is missing",
    "cache_corrupt": "Cache is corrupted",
    "steam_not_found": "Game not found on Steam",
    "steam_unavailable": "Steam data is unavailable",
    "hltb_not_found": "Game not found on How Long To Beat",
    "hltb_unavailable": "How Long To Beat data is unavailable",
    "fx_unavailable": "Currency rates are unavailable",
    "meta_unavailable": "Backloggd metadata is unavailable",
    "game_not_found": "Game not found in the library",
    "game_ambiguous": "Several games match the query",
    "validation_error": "Invalid value",
    "storage_error": "Storage access failed",
    "import_invalid": "The import file is not valid JSON or CSV",
    "import_too_large": "The import file is too large",
    "import_too_many": "The import has too many entries",
    "backup_not_found": "Backup not found",
    "trash_not_found": "Deleted item not found",
    "notifications_unavailable": "Notifications are unavailable in this Hermes install",
    "notifications_failed": "Could not send or schedule notifications",
    "profiles_unavailable": "Hermes profiles are unavailable in this install",
    "hermes_profile_not_found": "That Hermes profile does not exist",
    "hermes_profile_exists": "A Hermes profile with that name already exists",
    "profile_create_failed": "Could not create the Hermes profile",
    "bad_request": "Invalid request",
    "response_too_large": "Response is too large",
    "auth_required": "Connect a Backloggd session first",
    "auth_expired": "The Backloggd session has expired; reconnect it",
    "auth_invalid": "The Backloggd session could not be verified",
    "auth_mismatch": "The pending operation belongs to a different Backloggd account",
    "browser_unavailable": "Hermes browser access is unavailable",
    "browser_no_session": "No Backloggd session was found in the Hermes browser",
    "log_missing": "No Backloggd log exists for this game",
    "write_failed": "The change could not be saved to Backloggd",
    "write_unconfirmed": "The write may not have reached Backloggd",
    "write_unsupported": "This write is not supported",
    "pending_not_found": "Pending operation not found",
    "pending_conflict": "Pending operation was already decided",
    "pending_expired": "Pending operation has expired",
    "unknown": "Unknown error",
}


def short_reason(exc: Exception, limit: int = 200) -> str:
    """A bounded, readable OS/exception reason for structured error params."""
    text = f"{type(exc).__name__}: {exc}".strip()
    return text if len(text) <= limit else text[: limit - 1] + "…"


class PluginError(Exception):
    """An error that is safe and useful to show to a person."""

    def __init__(self, code: str, params: dict | None = None, status: int = 400) -> None:
        self.code = code
        self.params = dict(params or {})
        self.status = status
        super().__init__(self.detail)

    @property
    def detail(self) -> str:
        return DETAILS.get(self.code, DETAILS["unknown"])

    def to_payload(self) -> dict:
        return {"code": self.code, "params": self.params, "detail": self.detail}


def error(code: str, status: int = 400, **params) -> PluginError:
    return PluginError(code, params, status)
