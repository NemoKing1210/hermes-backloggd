"""Agent half of the hermes-backloggd plugin.

The page lives in the desktop app (``desktop/plugin.js``) and the data behind
``dashboard/plugin_api.py``. This half only adds the ``/games`` slash command so
the same library can be read from chat on any platform, in every UI language.
"""

from __future__ import annotations

import logging
import sys
from pathlib import Path

logger = logging.getLogger(__name__)

_DASHBOARD = Path(__file__).resolve().parent / "dashboard"
if str(_DASHBOARD) not in sys.path:
    sys.path.insert(0, str(_DASHBOARD))


def handle_games(raw_args: str) -> str:
    """`/games [status|setup <user>|sync|lang <code>|top [N]|suggest [N]|<search>]`."""
    from backloggd_games.service import get_service

    return get_service().chat_reply(raw_args or "")


def register(ctx) -> None:
    ctx.register_command(
        "games",
        handler=handle_games,
        description="Backloggd library: sections, search, top rated, what to play",
        args_hint="[help|status|setup <user>|sync|lang <code>|top [N]|suggest [N]|<search>]",
    )
    from backloggd_games.agent_tools import register_tools

    register_tools(ctx)
