"""Entry point used by the generated Hermes cron script (no-agent mode)."""

from __future__ import annotations

import sys
from datetime import date

from . import notifications


def run(service, today: date | None = None) -> str:
    return notifications.build_digest(service, today)


def main(argv=None) -> int:
    del argv
    from .service import get_service

    text = run(get_service(), notifications.local_today())
    if text.strip():
        print(text)
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
