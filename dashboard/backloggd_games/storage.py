"""JSON persistence: atomic writes, per-file locks, corruption tolerance."""

from __future__ import annotations

import json
import os
import threading
import time
from pathlib import Path

_LOCKS: dict[str, threading.Lock] = {}
_LOCKS_GUARD = threading.Lock()
MAX_QUARANTINE_COPIES = 3


def _lock_for(path: Path) -> threading.Lock:
    key = str(path.absolute())
    with _LOCKS_GUARD:
        lock = _LOCKS.get(key)
        if lock is None:
            lock = _LOCKS[key] = threading.Lock()
        return lock


def write_json_atomic(path: Path, value) -> None:
    """Write ``value`` so readers see either the old file or the new one."""
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    with _lock_for(path):
        tmp = path.with_name(path.name + ".tmp")
        with open(tmp, "w", encoding="utf-8") as fh:
            json.dump(value, fh, ensure_ascii=False, indent=1)
            fh.flush()
            os.fsync(fh.fileno())
        os.replace(tmp, path)


def read_json(path: Path, default):
    try:
        with open(path, encoding="utf-8") as fh:
            return json.load(fh)
    except FileNotFoundError:
        return default
    except (OSError, ValueError):
        return default


class JsonStore:
    """One JSON document with atomic replacement and a readable last error."""

    def __init__(self, path: Path) -> None:
        self.path = Path(path)
        self.last_error: str | None = None

    def read(self, default):
        try:
            with open(self.path, encoding="utf-8") as fh:
                return json.load(fh)
        except FileNotFoundError:
            return default
        except (OSError, ValueError) as exc:
            self.last_error = f"{type(exc).__name__}: {exc}"
            return default

    def quarantine(self) -> None:
        """Move an unusable document aside so a fresh one can be written.

        The newest copy stays at ``*.corrupt``; older copies rotate through
        ``*.corrupt.1`` … ``*.corrupt.{MAX_QUARANTINE_COPIES - 1}`` so repeated
        failures never overwrite the evidence of the first one.
        """
        target = self.path.with_name(self.path.name + ".corrupt")
        if not self.path.exists():
            return
        try:
            for index in range(MAX_QUARANTINE_COPIES - 1, 0, -1):
                source = target.with_name(f"{target.name}.{index}")
                if not source.exists():
                    continue
                if index + 1 >= MAX_QUARANTINE_COPIES:
                    source.unlink()
                else:
                    os.replace(source, target.with_name(f"{target.name}.{index + 1}"))
            if target.exists():
                if MAX_QUARANTINE_COPIES > 1:
                    os.replace(target, target.with_name(f"{target.name}.1"))
                else:
                    target.unlink()
            os.replace(self.path, target)
        except OSError as exc:
            self.last_error = f"{type(exc).__name__}: {exc}"
            return
        self.last_error = f"Quarantined to {target.name}"

    def write(self, value) -> None:
        self.last_error = None
        write_json_atomic(self.path, value)

    def clear(self) -> None:
        try:
            self.path.unlink()
        except FileNotFoundError:
            return

    def age_seconds(self) -> float | None:
        try:
            return max(0.0, time.time() - self.path.stat().st_mtime)
        except FileNotFoundError:
            return None
