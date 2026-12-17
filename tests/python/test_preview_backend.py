import importlib.util
import json
import os
import sys
import time
from pathlib import Path

import pytest

from backloggd_games.errors import PluginError

ROOT = Path(__file__).resolve().parents[2]
FRAMEWORK_PY = ROOT / "node_modules" / "@nemoking" / "hermes-plugin-preview" / "src" / "python"
if str(FRAMEWORK_PY) not in sys.path:
    sys.path.insert(0, str(FRAMEWORK_PY))

from hermes_preview.adapter import BackendContext
from hermes_preview.responses import FileResponse


@pytest.fixture(autouse=True)
def _restore_hermes_home(monkeypatch):
    monkeypatch.setenv("HERMES_HOME", os.environ.get("HERMES_HOME", ""))


def load_adapter():
    path = ROOT / "preview" / "backend.py"
    spec = importlib.util.spec_from_file_location("preview_backend_adapter", path)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def make_backend(tmp_path, dataset=None):
    dataset = dataset or json.loads((ROOT / "preview" / "scenarios.json").read_text(encoding="utf-8"))
    context = BackendContext(
        plugin_root=ROOT,
        preview_dir=ROOT / "preview",
        data_dir=tmp_path / "data",
        prefix="/api/plugins/hermes-backloggd",
        dataset=dataset,
    )
    backend = load_adapter().create_backend(context)
    backend.sync_delay = 0.001
    return backend


def test_demo_route_surface_matches_the_static_backend(tmp_path):
    backend = make_backend(tmp_path)
    assert backend.reset("demo") == "demo"

    health = backend.handle("GET", "/health", {}, None)
    assert health["configured"] is True
    assert health["has_library"] is True
    assert health["games"] >= 25

    overview = backend.handle("GET", "/overview", {}, None)
    assert overview["total"] == health["games"]
    assert overview["stale"] is False

    page = backend.handle(
        "GET",
        "/games",
        {"section": ["backlog"], "sort": ["title"], "limit": ["2"]},
        None,
    )
    assert len(page["items"]) == 2
    assert page["total"] == 5

    stats = backend.handle("GET", "/stats", {}, None)
    assert stats["totals"]["total"] == health["games"]
    assert stats["rating_histogram"]

    meta = backend.handle("GET", "/meta", {"slugs": ["hades,celeste"]}, None)
    assert meta["hades"]["community_rating"]
    assert meta["celeste"]["genres"]

    hltb = backend.handle("GET", "/hltb", {"titles": ["Hades|Celeste"]}, None)
    assert hltb["Hades"]["main"] > 0

    steam = backend.handle("GET", "/steam/game", {"title": ["Hades"]}, None)
    assert steam["available"] is True
    assert steam["screenshots"]

    detail = backend.handle("GET", "/games/hades", {}, None)
    assert detail["game"]["title"] == "Hades"
    assert any(item["slug"] == "hades-ii" for item in detail["series"])

    assert backend.handle("GET", "/similar/hades", {}, None)["items"]
    assert backend.handle("GET", "/suggest", {}, None)["items"]


def test_export_returns_file_response_and_errors_are_structured(tmp_path):
    backend = make_backend(tmp_path)
    backend.reset("demo")

    exported = backend.handle("GET", "/export", {"format": ["json"]}, None)
    assert isinstance(exported, FileResponse)
    assert exported.content_type == "application/json"
    assert exported.filename == "backloggd-library.json"
    payload = json.loads(exported.content)
    assert payload["games"]["hades"]

    csv_export = backend.handle("GET", "/export", {"format": ["csv"]}, None)
    assert isinstance(csv_export, FileResponse)
    assert csv_export.content_type == "text/csv"
    assert csv_export.filename == "backloggd-library.csv"
    assert b"Hades" in csv_export.content

    with pytest.raises(PluginError) as missing:
        backend.handle("GET", "/does-not-exist", {}, None)
    assert missing.value.code == "not_found"
    assert missing.value.status == 404

    with pytest.raises(PluginError) as bad_format:
        backend.handle("GET", "/export", {"format": ["pdf"]}, None)
    assert bad_format.value.code == "bad_request"
    assert bad_format.value.status == 400


def test_bare_stale_and_empty_scenarios(tmp_path):
    backend = make_backend(tmp_path)

    assert backend.reset("does-not-exist") == "demo"

    assert backend.reset("bare") == "bare"
    assert backend.handle("GET", "/health", {}, None)["games"] == 5
    assert backend.handle("GET", "/meta", {"slugs": ["hades"]}, None)["hades"] is None
    assert backend.handle("GET", "/steam/game", {"title": ["Hades"]}, None) is None

    assert backend.reset("stale") == "stale"
    assert backend.handle("GET", "/overview", {}, None)["stale"] is True

    assert backend.reset("empty") == "empty"
    assert backend.handle("GET", "/health", {}, None)["configured"] is False
    with pytest.raises(PluginError) as missing:
        backend.handle("GET", "/overview", {}, None)
    assert missing.value.code == "cache_missing"

    profile = backend.handle("POST", "/account/preview", {}, {"value": "new_player"})
    assert profile["username"] == "new_player"
    backend.handle("POST", "/account", {}, {"value": "@new_player"})
    assert backend.handle("GET", "/health", {}, None)["configured"] is True

    backend.handle("POST", "/sync", {}, {})
    deadline = time.time() + 5
    while time.time() < deadline:
        status = backend.handle("GET", "/sync/status", {}, None)
        if not status["running"]:
            break
        time.sleep(0.01)
    status = backend.handle("GET", "/sync/status", {}, None)
    assert status["running"] is False and status["phase"] == "done"
    assert backend.handle("GET", "/health", {}, None)["has_library"] is True


def test_config_caches_and_diagnostics(tmp_path):
    backend = make_backend(tmp_path)
    backend.reset("demo")

    saved = backend.handle(
        "PUT",
        "/config",
        {},
        {"patch": {"appearance": {"pageSize": 12}, "data": {"autoSync": "off"}}},
    )
    assert saved["appearance"]["pageSize"] == 12
    assert saved["data"]["autoSync"] == "off"

    cleared = backend.handle("POST", "/cache/clear", {}, {"kind": "meta"})
    assert cleared["cleared"] == ["meta"]
    assert backend.handle("GET", "/meta", {"slugs": ["hades"]}, None)["hades"] is None

    diagnostics = backend.handle("GET", "/diagnostics", {}, None)
    assert diagnostics["caches"]["meta"] is False
    assert diagnostics["caches"]["library"] is True
    assert diagnostics["hermes_home"].endswith("hermes-home")


def test_preview_extended_routes(tmp_path):
    backend = make_backend(tmp_path)
    backend.reset("demo")

    history = backend.handle("GET", "/history", {}, None)
    assert history["snapshots"]

    stats = backend.handle("GET", "/stats", {}, None)
    assert "budget" in stats and "coverage" in stats["budget"]

    saved = backend.handle(
        "PUT",
        "/overlay/hades",
        {},
        {"note": "preview note", "tags": ["cozy"], "queue": True, "completed_at": "2026-12-01"},
    )
    assert saved["personal"]["note"] == "preview note"
    detail = backend.handle("GET", "/games/hades", {}, None)
    assert detail["game"]["personal"]["note"] == "preview note"

    removed = backend.handle("DELETE", "/overlay/hades", {}, None)
    assert removed["deleted"] == "hades"
    items = backend.handle("GET", "/trash", {}, None)["items"]
    assert items
    backend.handle("POST", "/trash/restore", {}, {"id": items[0]["id"]})
    assert backend.handle("GET", "/games/hades", {}, None)["game"]["personal"]["note"] == "preview note"

    status = backend.handle("GET", "/notifications/status", {}, None)
    assert status["available"] is True
    assert "preview" in status
    updated = backend.handle(
        "PUT",
        "/notifications",
        {},
        {"enabled": True, "time": "08:15", "target": "telegram:1", "schedule": "daily"},
    )
    assert updated["enabled"] is True and updated["time"] == "08:15"
    assert backend.handle("POST", "/notifications/test", {}, {}) == {"ok": True}

    preview = backend.handle(
        "POST",
        "/import",
        {},
        {
            "data": '{"games": {"hades": {"title": "Hades", "rating": 5}}}',
            "mode": "merge",
            "preview": True,
        },
    )
    assert preview["applied"] is False
    assert preview["updated"] == 1
    applied = backend.handle(
        "POST",
        "/import",
        {},
        {
            "data": '{"games": {"hades": {"title": "Hades", "rating": 5}}}',
            "mode": "merge",
            "preview": False,
        },
    )
    assert applied["applied"] is True
    assert applied["backup"]
    assert backend.handle("GET", "/backups", {}, None)["items"]
    assert backend.handle("GET", "/games/hades", {}, None)["game"]["rating"] == 5

    ics = backend.handle("GET", "/wishlist.ics", {}, None)
    assert isinstance(ics, FileResponse)
    assert ics.content_type.startswith("text/calendar")
    assert ics.filename == "backloggd-wishlist.ics"


def test_preview_profile_routes(tmp_path):
    backend = make_backend(tmp_path)
    backend.reset("demo")

    status = backend.handle("GET", "/profiles", {}, None)
    assert status["available"] is True
    assert status["current"] == "default" and status["target"] == "backloggd"
    assert status["linked"] == ""
    assert any(item["id"] == "default" for item in status["profiles"])

    created = backend.handle("POST", "/profiles/create", {}, {})
    assert created["linked"] == "backloggd"
    assert created["result"]["created"] == "backloggd"
    assert "SOUL.md" in created["result"]["applied"]["files"]
    assert "plugin-data/library.json" in created["result"]["applied"]["files"]
    assert any(item["id"] == "backloggd" and item["isLinked"] for item in created["profiles"])

    linked = backend.handle("PUT", "/profiles/link", {}, {"name": "default", "apply": False})
    assert linked["linked"] == "default"
    assert linked["result"] == {"linked": "default", "applied": None}

    applied = backend.handle("POST", "/profiles/apply", {}, {"name": "default"})
    assert applied["result"]["profile"] == "default"
    assert isinstance(applied["result"]["warnings"], list)

    unlinked = backend.handle("DELETE", "/profiles/link", {}, None)
    assert unlinked["linked"] == ""
    assert all(item["isLinked"] is False for item in unlinked["profiles"])

    with pytest.raises(PluginError) as invalid:
        backend.handle("PUT", "/profiles/link", {}, {"name": "../x"})
    assert invalid.value.code == "validation_error"


def test_preview_auth_writes_and_pending_routes(tmp_path):
    backend = make_backend(tmp_path)
    backend.reset("demo")
    auth = backend.handle("GET", "/auth", {}, None)
    assert auth["connected"] is False and auth["browserAvailable"] is True
    with pytest.raises(PluginError) as exc:
        backend.handle("GET", "/games/hades/log", {}, None)
    assert exc.value.code == "auth_required"

    with pytest.raises(PluginError) as exc:
        backend.handle("POST", "/auth/manual", {}, {"cookie": ""})
    assert exc.value.code == "auth_invalid"
    manual = backend.handle("POST", "/auth/manual", {}, {"cookie": "_backloggd_session=abc"})
    assert manual["connected"] is True and manual["source"] == "manual" and manual["username"]
    log = backend.handle("GET", "/games/hades/log", {}, None)
    assert log["log"]["exists"] is True and log["log"]["playthrough_id"] == 1

    status = backend.handle(
        "POST",
        "/writes",
        {},
        {"operation": "status", "game": "hades", "fields": {"status": "backlog"}},
    )
    assert status["ok"] is True and status["game"]["lists"] == ["backlog"]
    backend.handle("POST", "/writes", {}, {"operation": "rate", "game": "hades", "fields": {"rating": 8}})
    assert backend.handle("GET", "/games/hades", {}, None)["game"]["rating"] == 8

    backend.handle("PUT", "/config", {}, {"patch": {"writes": {"confirmBots": True}}})
    queued = backend.handle(
        "POST",
        "/writes",
        {},
        {"operation": "favorite", "game": "hades", "fields": {"favorite": True}, "source": "tool"},
    )
    item = queued["pending"]
    assert item["status"] == "pending"
    listed = backend.handle("GET", "/pending", {}, None)
    assert listed["items"][0]["id"] == item["id"]
    approved = backend.handle("POST", f"/pending/{item['id']}/approve", {}, {})
    assert approved["status"] == "done"
    assert backend.handle("GET", "/games/hades", {}, None)["game"]["favorite"] is True

    queued_two = backend.handle(
        "POST",
        "/writes",
        {},
        {"operation": "rate", "game": "hades", "fields": {"rating": 5}, "source": "tool"},
    )
    rejected = backend.handle("POST", f"/pending/{queued_two['pending']['id']}/reject", {}, {})
    assert rejected["status"] == "rejected"

    removed = backend.handle("POST", "/writes", {}, {"operation": "remove", "game": "celeste"})
    assert removed["removed"] is True
    with pytest.raises(PluginError) as exc:
        backend.handle("GET", "/games/celeste", {}, None)
    assert exc.value.code == "game_not_found"

    browser = backend.handle("POST", "/auth/browser", {}, {})
    assert browser["connected"] is True and browser["source"] == "browser"
    disconnected = backend.handle("DELETE", "/auth", {}, None)
    assert disconnected["connected"] is False
