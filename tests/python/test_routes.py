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
