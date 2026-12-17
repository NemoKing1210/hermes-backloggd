from datetime import UTC, datetime, timedelta
from pathlib import Path

import pytest

from backloggd_games.errors import PluginError
from backloggd_games.pending import PendingStore

NOW = datetime(2026, 12, 17, 12, 0, tzinfo=UTC)


def test_add_list_and_expiry(tmp_path):
    store = PendingStore(tmp_path)
    item = store.add(
        user_id=1,
        operation="status",
        game={"slug": "hades", "id": "1", "title": "Hades"},
        params={"status": "completed"},
        now=NOW,
    )
    assert item["status"] == "pending" and item["expires_at"] > item["created_at"]
    assert store.list(now=NOW)[0]["id"] == item["id"]
    later = NOW + timedelta(hours=25)
    expired = store.list(now=later)
    assert expired[0]["status"] == "expired"


def test_mark_transitions_are_guarded(tmp_path):
    store = PendingStore(tmp_path)
    item = store.add(
        user_id=1,
        operation="favorite",
        game={"slug": "hades", "id": "1", "title": "Hades"},
        params={"favorite": True},
        now=NOW,
    )
    done = store.mark_done(item["id"], {"ok": True})
    assert done["status"] == "done" and done["result"] == {"ok": True}
    with pytest.raises(PluginError) as exc:
        store.mark_rejected(item["id"])
    assert exc.value.code == "pending_conflict"
    with pytest.raises(PluginError) as exc:
        store.get("missing")
    assert exc.value.code == "pending_not_found"


def test_corrupt_file_is_tolerated(tmp_path):
    (tmp_path / "pending.json").write_text("{nope", encoding="utf-8")
    assert PendingStore(tmp_path).list(now=NOW) == []
