"""Backloggd for Hermes — backend package (stdlib only at runtime)."""

from __future__ import annotations

import hashlib
from pathlib import Path


def _source_stamp(root: Path | None = None) -> str:
    base = Path(__file__).resolve().parent if root is None else Path(root)
    digest = hashlib.sha256()
    for path in sorted(base.rglob("*.py"), key=lambda item: item.relative_to(base).as_posix()):
        digest.update(path.relative_to(base).as_posix().encode("utf-8"))
        digest.update(b"\0")
        digest.update(path.read_bytes())
    return digest.hexdigest()


SOURCE_STAMP = _source_stamp()
