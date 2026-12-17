"""Pending bot write operations awaiting approval."""

from __future__ import annotations

import threading
import uuid
from datetime import UTC, datetime, timedelta
from pathlib import Path

from .errors import error as make_error
from .storage import JsonStore

PENDING_MAX_ITEMS = 100
PENDING_TTL_HOURS = 24


def _parse_dt(value) -> datetime | None:
    if not isinstance(value, str) or not value.strip():
        return None
    try:
        parsed = datetime.fromisoformat(value.strip())
    except ValueError:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=UTC)
    return parsed


class PendingStore:
    """Atomic JSON store for bot writes that need confirmation."""

    def __init__(self, data_dir) -> None:
        self.data_dir = Path(data_dir)
        self.path = self.data_dir / "pending.json"
        self._store = JsonStore(self.path)
        self._lock = threading.RLock()

    def _read_items(self) -> list[dict]:
        raw = self._store.read({})
        if not isinstance(raw, dict):
            return []
        items = raw.get("items")
        if not isinstance(items, list):
            return []
        return [item for item in items if isinstance(item, dict)]

    def _write_items(self, items: list[dict]) -> None:
        if len(items) > PENDING_MAX_ITEMS:
            pending = [item for item in items if item.get("status") == "pending"]
            decided = [item for item in items if item.get("status") != "pending"]
            if len(pending) > PENDING_MAX_ITEMS:
                pending = pending[-PENDING_MAX_ITEMS:]
            keep_decided = max(0, PENDING_MAX_ITEMS - len(pending))
            items = pending + decided[-keep_decided:] if keep_decided else pending
        self._store.write({"version": 1, "items": items})

    def add(
        self,
        *,
        user_id: int,
        operation: str,
        game: dict,
        params: dict,
        source: str = "tool",
        ttl_hours: int = PENDING_TTL_HOURS,
        now: datetime | None = None,
    ) -> dict:
        moment = now or datetime.now(UTC)
        if moment.tzinfo is None:
            moment = moment.replace(tzinfo=UTC)
        item = {
            "id": uuid.uuid4().hex,
            "created_at": moment.isoformat(),
            "expires_at": (moment + timedelta(hours=ttl_hours)).isoformat(),
            "user_id": user_id,
            "operation": operation,
            "game": {
                "slug": game.get("slug", ""),
                "id": str(game.get("id", "")),
                "title": game.get("title", ""),
            },
            "params": dict(params or {}),
            "source": source,
            "status": "pending",
            "error": None,
            "result": None,
            "decided_at": None,
        }
        with self._lock:
            items = self._read_items()
            items.append(item)
            self._write_items(items)
            return dict(item)

    def expire(self, now: datetime | None = None) -> list[dict]:
        moment = now or datetime.now(UTC)
        if moment.tzinfo is None:
            moment = moment.replace(tzinfo=UTC)
        with self._lock:
            items = self._read_items()
            changed = False
            for item in items:
                if item.get("status") != "pending":
                    continue
                expires = _parse_dt(item.get("expires_at"))
                if expires is not None and expires <= moment:
                    item["status"] = "expired"
                    item["decided_at"] = moment.isoformat()
                    changed = True
            if changed:
                self._write_items(items)
            return items

    def list(self, now: datetime | None = None) -> list[dict]:
        items = self.expire(now)
        return [dict(item) for item in reversed(items)]

    def get(self, pending_id: str) -> dict:
        with self._lock:
            for item in self._read_items():
                if item.get("id") == pending_id:
                    return dict(item)
        raise make_error("pending_not_found", status=404)

    def _transition(self, pending_id: str, status: str, **fields) -> dict:
        with self._lock:
            items = self._read_items()
            target = None
            for item in items:
                if item.get("id") == pending_id:
                    target = item
                    break
            if target is None:
                raise make_error("pending_not_found", status=404)
            if target.get("status") != "pending":
                raise make_error("pending_conflict", status=409)
            target["status"] = status
            target["decided_at"] = datetime.now(UTC).isoformat()
            target.update(fields)
            self._write_items(items)
            return dict(target)

    def mark_done(self, pending_id: str, result: dict) -> dict:
        return self._transition(pending_id, "done", result=dict(result or {}))

    def mark_rejected(self, pending_id: str) -> dict:
        return self._transition(pending_id, "rejected")

    def mark_failed(self, pending_id: str, error: dict) -> dict:
        return self._transition(pending_id, "failed", error=dict(error or {}))


__all__ = ["PENDING_MAX_ITEMS", "PENDING_TTL_HOURS", "PendingStore"]
