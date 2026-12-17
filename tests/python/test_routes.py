import pathlib
import sys

from fastapi import FastAPI
from fastapi.testclient import TestClient

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "dashboard"))
import plugin_api


def client(monkeypatch, service):
    monkeypatch.setattr(plugin_api, "get_service", lambda: service)
    app = FastAPI()
    app.include_router(plugin_api.router, prefix="/api/plugins/hermes-backloggd")
    return TestClient(app)


def test_health_ok(monkeypatch):
    class S:
        def health(self):
            return {"configured": False}

    c = client(monkeypatch, S())
    r = c.get("/api/plugins/hermes-backloggd/health")
    assert r.status_code == 200 and r.json()["configured"] is False


def test_plugin_error_shape(monkeypatch):
    from backloggd_games.errors import error

    class S:
        def overview(self):
            raise error("cache_missing", status=409)

    c = client(monkeypatch, S())
    r = c.get("/api/plugins/hermes-backloggd/overview")
    assert r.status_code == 409
    assert r.json() == {"code": "cache_missing", "params": {}, "detail": "Cache is missing"}


def test_unexpected_errors_become_structured(monkeypatch):
    class S:
        def health(self):
            raise RuntimeError("boom")

    c = client(monkeypatch, S())
    r = c.get("/api/plugins/hermes-backloggd/health")
    assert r.status_code == 500
    assert r.json()["code"] == "unknown"


def test_games_passes_filters(monkeypatch):
    seen = {}

    class S:
        def games(self, params):
            seen.update(params)
            return {"items": [], "total": 0}

    c = client(monkeypatch, S())
    r = c.get("/api/plugins/hermes-backloggd/games?section=backlog&rating=9&q=hades&limit=24")
    assert r.status_code == 200
    assert seen["section"] == "backlog" and seen["rating"] == 9 and seen["q"] == "hades"


def test_export_headers(monkeypatch):
    class S:
        def export(self, fmt):
            return (b"a,b\n1,2\n", "text/csv", "library.csv")

    c = client(monkeypatch, S())
    r = c.get("/api/plugins/hermes-backloggd/export?format=csv")
    assert r.status_code == 200 and r.headers["content-type"].startswith("text/csv")
    assert "library.csv" in r.headers["content-disposition"]


def test_bad_body_is_400(monkeypatch):
    class S:
        def update_config(self, patch):
            return patch

    c = client(monkeypatch, S())
    r = c.put("/api/plugins/hermes-backloggd/config", json={"patch": "nope"})
    assert r.status_code == 400 and r.json()["code"] == "bad_request"


def test_unexpected_errors_log_a_traceback(monkeypatch, caplog):
    import logging

    class S:
        def health(self):
            raise RuntimeError("boom")

    c = client(monkeypatch, S())
    with caplog.at_level(logging.ERROR):
        r = c.get("/api/plugins/hermes-backloggd/health")
    assert r.status_code == 500
    assert any(record.exc_info and "boom" in str(record.exc_info[1]) for record in caplog.records)


def test_storage_errors_become_structured_with_reason(monkeypatch, caplog):
    import logging

    class S:
        def health(self):
            raise OSError("disk full")

    c = client(monkeypatch, S())
    with caplog.at_level(logging.ERROR):
        r = c.get("/api/plugins/hermes-backloggd/health")
    assert r.status_code == 500
    body = r.json()
    assert body["code"] == "storage_error"
    assert "disk full" in body["params"]["reason"]
    assert any(record.exc_info for record in caplog.records)


def test_history_overlay_trash_and_import_routes(monkeypatch):
    seen = {}

    class S:
        def history(self):
            return {"snapshots": [], "latest_diff": None, "insights": []}

        def save_overlay(self, slug, payload):
            seen["overlay"] = (slug, payload)
            return {"note": payload.get("note")}

        def delete_overlay(self, slug):
            seen["delete_overlay"] = slug
            return {"deleted": slug}

        def trash(self):
            return {"items": []}

        def restore_trash(self, trash_id):
            return {"slug": trash_id}

        def delete_trash(self, trash_id):
            return {"deleted": trash_id}

        def import_library(self, data, *, format="auto", mode="merge", preview=False):
            seen["import"] = (data, format, mode, preview)
            return {"applied": not preview, "created": 1, "updated": 0, "skipped": 0}

    c = client(monkeypatch, S())
    assert c.get("/api/plugins/hermes-backloggd/history").json()["insights"] == []
    r = c.put("/api/plugins/hermes-backloggd/overlay/hades", json={"note": "hi"})
    assert r.status_code == 200 and r.json()["personal"]["note"] == "hi"
    assert seen["overlay"] == ("hades", {"note": "hi"})
    r = c.delete("/api/plugins/hermes-backloggd/overlay/hades")
    assert r.json() == {"deleted": "hades"}
    assert seen["delete_overlay"] == "hades"
    assert c.get("/api/plugins/hermes-backloggd/trash").json() == {"items": []}
    assert c.post("/api/plugins/hermes-backloggd/trash/restore", json={"id": "t1"}).json() == {"slug": "t1"}
    assert c.post("/api/plugins/hermes-backloggd/trash/delete", json={"id": "t1"}).json() == {"deleted": "t1"}
    r = c.post(
        "/api/plugins/hermes-backloggd/import",
        json={"data": "{}", "format": "json", "mode": "replace", "preview": True},
    )
    assert r.json()["applied"] is False
    assert seen["import"] == ("{}", "json", "replace", True)


def test_backups_notifications_and_ics_routes(monkeypatch):
    seen = {}

    class S:
        def create_backup(self):
            return "library.backup-20261217-120000.json"

        def list_backups(self):
            return {"items": [{"name": "a.json"}]}

        def restore_backup(self, name):
            seen["restore"] = name
            return {"restored": name}

        def delete_backup(self, name):
            return {"deleted": name}

        def notifications_status(self):
            return {"available": True, "enabled": False, "preview": "hi"}

        def save_notifications(self, payload):
            seen["save"] = payload
            return {"available": True, "enabled": payload.get("enabled", False)}

        def notifications_test(self, target=None):
            seen["test"] = target
            return {"ok": True}

        def wishlist_ics(self):
            return "BEGIN:VCALENDAR\r\nEND:VCALENDAR\r\n"

    c = client(monkeypatch, S())
    assert c.get("/api/plugins/hermes-backloggd/backups").json()["items"][0]["name"] == "a.json"
    assert c.post("/api/plugins/hermes-backloggd/backups/restore", json={"name": "a.json"}).json() == {
        "restored": "a.json"
    }
    assert c.post("/api/plugins/hermes-backloggd/backups/delete", json={"name": "a.json"}).json() == {
        "deleted": "a.json"
    }
    assert c.get("/api/plugins/hermes-backloggd/notifications/status").json()["preview"] == "hi"
    r = c.put("/api/plugins/hermes-backloggd/notifications", json={"enabled": True, "time": "08:00"})
    assert r.json()["enabled"] is True
    assert seen["save"] == {"enabled": True, "time": "08:00"}
    assert c.post(
        "/api/plugins/hermes-backloggd/notifications/test", json={"target": "telegram:1"}
    ).json() == {"ok": True}
    assert seen["test"] == "telegram:1"
    r = c.get("/api/plugins/hermes-backloggd/wishlist.ics")
    assert r.status_code == 200
    assert r.headers["content-type"].startswith("text/calendar")
    assert "backloggd-wishlist.ics" in r.headers["content-disposition"]
    assert "VCALENDAR" in r.text


def test_auth_write_log_and_pending_routes(monkeypatch):
    seen = {}

    class S:
        def auth_status(self):
            return {"connected": False, "browserAvailable": True}

        def connect_manual(self, cookie):
            seen["manual"] = cookie
            return {"connected": True, "source": "manual"}

        def connect_browser(self):
            return {"connected": True, "source": "browser"}

        def disconnect_auth(self):
            return {"connected": False}

        def current_log(self, game_id):
            seen["log"] = game_id
            return {"game": {"slug": game_id}, "log": {"exists": True}}

        def write(self, operation, game=None, fields=None, *, slug=None, game_id=None):
            seen["write"] = (operation, game, fields, slug, game_id)
            return {"ok": True, "game": {"slug": game or slug or game_id}}

        def list_pending(self):
            return {"items": [{"id": "p1", "status": "pending"}]}

        def approve_pending(self, pending_id):
            return {"id": pending_id, "status": "done"}

        def reject_pending(self, pending_id):
            return {"id": pending_id, "status": "rejected"}

    c = client(monkeypatch, S())
    base = "/api/plugins/hermes-backloggd"
    assert c.get(f"{base}/auth").json() == {"connected": False, "browserAvailable": True}
    r = c.post(f"{base}/auth/manual", json={"cookie": "_backloggd_session=abc"})
    assert r.status_code == 200 and seen["manual"] == "_backloggd_session=abc"
    assert c.post(f"{base}/auth/browser", json={}).json()["source"] == "browser"
    assert c.delete(f"{base}/auth").json() == {"connected": False}
    assert c.get(f"{base}/games/hades/log").json()["log"]["exists"] is True
    assert seen["log"] == "hades"

    r = c.post(
        f"{base}/writes",
        json={"operation": "status", "game": "Hades", "fields": {"status": "backlog"}},
    )
    assert r.status_code == 200
    assert seen["write"] == ("status", "Hades", {"status": "backlog"}, None, None)

    r = c.post(f"{base}/writes", json={"operation": "remove", "slug": "hades"})
    assert r.status_code == 200
    assert seen["write"] == ("remove", None, None, "hades", None)

    r = c.post(f"{base}/writes", json={"operation": "rate", "gameId": "101", "fields": {"rating": 9}})
    assert r.status_code == 200
    assert seen["write"] == ("rate", None, {"rating": 9}, None, "101")

    assert c.get(f"{base}/pending").json()["items"][0]["id"] == "p1"
    assert c.post(f"{base}/pending/p1/approve", json={}).json()["status"] == "done"
    assert c.post(f"{base}/pending/p1/reject", json={}).json()["status"] == "rejected"


def test_auth_and_write_route_validation(monkeypatch):
    class S:
        def write(self, *args, **kwargs):
            raise AssertionError("should not be called")

    c = client(monkeypatch, S())
    base = "/api/plugins/hermes-backloggd"

    r = c.post(f"{base}/auth/manual", json={"cookie": 123})
    assert r.status_code == 400 and r.json()["code"] == "bad_request"

    r = c.post(f"{base}/writes", json={"operation": "status", "game": "Hades", "fields": "nope"})
    assert r.status_code == 400
    assert r.json()["code"] == "bad_request"

    r = c.post(f"{base}/writes", json={"game": "Hades"})
    assert r.status_code == 400
    assert r.json()["code"] == "validation_error"
    assert r.json()["params"]["field"] == "operation"

    r = c.post(f"{base}/writes", json={"operation": "status", "fields": {"status": "backlog"}})
    assert r.status_code == 400
    assert r.json()["code"] == "validation_error"
    assert r.json()["params"]["field"] == "game"

    r = c.post(f"{base}/writes", json={"operation": "status", "game": 5})
    assert r.status_code == 400 and r.json()["code"] == "bad_request"
