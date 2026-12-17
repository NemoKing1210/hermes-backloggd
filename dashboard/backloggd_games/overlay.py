"""Local, synced-overlay personal data for a game (notes, tags, queue, date)."""

from __future__ import annotations

from datetime import date

from .errors import error

MAX_NOTE = 2000
MAX_TAGS = 10
MAX_TAG_LENGTH = 32
MAX_TRASH = 50


def normalize_payload(payload) -> dict:
    if not isinstance(payload, dict):
        raise error("validation_error", field="personal")
    raw_note = payload.get("note", "")
    if raw_note is None:
        raw_note = ""
    if not isinstance(raw_note, str):
        raise error("validation_error", field="note")
    note = raw_note.strip()
    if len(note) > MAX_NOTE:
        raise error("validation_error", field="note")

    raw_tags = payload.get("tags", [])
    if raw_tags is None:
        raw_tags = []
    if not isinstance(raw_tags, (list, tuple)):
        raise error("validation_error", field="tags")
    tags: list[str] = []
    seen: set[str] = set()
    for item in raw_tags:
        if not isinstance(item, str):
            raise error("validation_error", field="tags")
        cleaned = item.strip()
        if not cleaned:
            continue
        if len(cleaned) > MAX_TAG_LENGTH:
            raise error("validation_error", field="tags")
        folded = cleaned.casefold()
        if folded in seen:
            continue
        seen.add(folded)
        tags.append(cleaned)
        if len(tags) > MAX_TAGS:
            raise error("validation_error", field="tags")

    raw_queue = payload.get("queue", False)
    if not isinstance(raw_queue, bool):
        raise error("validation_error", field="queue")

    raw_completed = payload.get("completed_at")
    completed_at = None
    if raw_completed not in (None, ""):
        if not isinstance(raw_completed, str):
            raise error("validation_error", field="completed_at")
        cleaned = raw_completed.strip()
        if len(cleaned) != 10:
            raise error("validation_error", field="completed_at")
        try:
            completed_at = date.fromisoformat(cleaned).isoformat()
        except ValueError:
            raise error("validation_error", field="completed_at") from None

    return {"note": note, "tags": tags, "queue": raw_queue, "completed_at": completed_at}


def is_empty(entry: dict) -> bool:
    return not (entry.get("note") or entry.get("tags") or entry.get("queue") or entry.get("completed_at"))


__all__ = ["MAX_NOTE", "MAX_TAGS", "MAX_TAG_LENGTH", "MAX_TRASH", "is_empty", "normalize_payload"]
