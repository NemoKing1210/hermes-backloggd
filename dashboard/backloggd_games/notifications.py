"""Pure digest computation for Hermes gateway notifications."""

from __future__ import annotations

import logging
from datetime import date, datetime

from . import actions, i18n
from .errors import PluginError

logger = logging.getLogger(__name__)


def local_today() -> date:
    """Today in the configured Hermes timezone (falls back to the host timezone)."""
    try:
        from hermes_time import now as hermes_now

        moment = hermes_now()
        if isinstance(moment, datetime):
            return moment.date()
    except Exception:  # notifications must still work outside Hermes
        logger.debug("Hermes time unavailable", exc_info=True)
    return datetime.now().astimezone().date()


def schedule_expression(time_value: str, weekday: int | None = None) -> str:
    hour_text, minute_text = time_value.strip().split(":", 1)
    if weekday is None:
        return f"{int(minute_text)} {int(hour_text)} * * *"
    cron_day = (int(weekday) + 1) % 7
    return f"{int(minute_text)} {int(hour_text)} * * {cron_day}"


def build_digest(service, today: date | None = None, locale: str | None = None) -> str:
    del today
    config = service.get_config()
    cfg = config.get("notifications") or {}
    if not config.get("account", {}).get("username"):
        return ""
    library = service._library()
    if library is None:
        return ""
    active = locale or actions.active_locale(service)
    lines: list[str] = []

    if cfg.get("includeStale", True):
        hours = max(1, int(config["data"]["staleAfterHours"]))
        if service._is_stale(library.synced_at, hours):
            when = (library.synced_at or "—")[:10]
            lines.append(i18n.translate("notify.stale", active, when=when))

    if cfg.get("includeSuggestions", True):
        try:
            picks = actions.suggest(service, source=None, limit=3)["items"]
        except PluginError:
            picks = []
        if picks:
            lines.append(i18n.translate("chat.suggest_header", active))
            for item in picks:
                lines.append(f"• {item['title']}")

    return "\n".join(lines)


def test_message(locale: str = "en") -> str:
    return i18n.translate("notify.test", locale)


__all__ = ["build_digest", "local_today", "schedule_expression", "test_message"]
