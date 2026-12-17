import json
from datetime import UTC, datetime

import pytest

from backloggd_games.errors import PluginError
from backloggd_games.library import build_library
from backloggd_games.scraper import Profile, RawCard
from backloggd_games.service import Service


def svc(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    return Service(data_dir=tmp_path / "data")


def test_health_when_unconfigured(tmp_path, monkeypatch):
    h = svc(tmp_path, monkeypatch).health()
    assert h["configured"] is False and h["has_library"] is False and h["version"] == "1.4.0"


def test_overview_requires_library(tmp_path, monkeypatch):
    with pytest.raises(PluginError) as e:
        svc(tmp_path, monkeypatch).overview()
    assert e.value.code == "cache_missing"


def test_set_account_clears_caches(tmp_path, monkeypatch):
    s = svc(tmp_path, monkeypatch)
    s.update_config({"account": {"username": "old"}})
    (s.data_dir / "library.json").write_text('{"games":{}}', encoding="utf-8")
    monkeypatch.setattr(
        s,
        "preview_account",
        lambda v: {"username": "new", "display_name": "N", "avatar": None, "profile_url": "u"},
    )
    s.set_account("new")
    assert s.get_config()["account"]["username"] == "new"
    assert not (s.data_dir / "library.json").exists()


def test_wrong_shaped_library_is_quarantined(tmp_path, monkeypatch):
    s = svc(tmp_path, monkeypatch)
    s.library_store.write(["not", "a", "library"])
    h = s.health()
    assert h["has_library"] is False
    assert (s.data_dir / "library.json.corrupt").exists()
    assert s.library_store.last_error


def test_undecodable_library_does_not_break_health(tmp_path, monkeypatch):
    s = svc(tmp_path, monkeypatch)
    (s.data_dir / "library.json").write_bytes(b"\xff\xfe{}")
    assert s.health()["has_library"] is False
    assert s.library_store.last_error


def test_similar_uses_cached_steam_tags(tmp_path, monkeypatch):
    s = svc(tmp_path, monkeypatch)
    lib = build_library(
        Profile("u", "U", None, {}, []),
        {
            "played": [
                RawCard("1", "bastion", "Bastion", 9, None),
                RawCard("2", "transistor", "Transistor", 9, None),
            ]
        },
        [],
        "t",
    )
    s.library_store.write(lib.to_dict())
    now = datetime.now(UTC).isoformat()

    def entry(kind, data):
        return {"v": 1, "at": now, "kind": kind, "data": data}

    s.data_dir.mkdir(parents=True, exist_ok=True)
    (s.data_dir / "steam_cache.json").write_text(
        json.dumps(
            {
                "search:bastion": entry("search", {"appid": 1, "name": "Bastion", "match": 1.0}),
                "search:transistor": entry("search", {"appid": 2, "name": "Transistor", "match": 1.0}),
                "tags:1": entry("tags", {"tags": ["Action", "Indie", "RPG"]}),
                "tags:2": entry("tags", {"tags": ["Action", "Indie", "RPG"]}),
            }
        ),
        encoding="utf-8",
    )
    items = s.similar("bastion")["items"]
    other = next(item for item in items if item["slug"] == "transistor")
    assert other["signals"]["tags"] == 1.0


def test_export_json_and_csv(tmp_path, monkeypatch):
    s = svc(tmp_path, monkeypatch)
    lib = build_library(
        Profile("u", "U", None, {}, []),
        {"played": [RawCard("1", "hades", "Hades", 9, None)]},
        [],
        "t",
    )
    s.library_store.write(lib.to_dict())
    body, media, name = s.export("csv")
    assert media == "text/csv" and b"Hades" in body and name.endswith(".csv")
    body, media, name = s.export("json")
    assert media == "application/json" and json.loads(body)["games"]["hades"]["rating"] == 9


def test_overview_reports_staleness(tmp_path, monkeypatch):
    s = svc(tmp_path, monkeypatch)
    lib = build_library(
        Profile("u", "U", None, {}, []),
        {"played": [RawCard("1", "hades", "Hades", 9, None)]},
        [],
        "2000-01-01T00:00:00+00:00",
    )
    s.library_store.write(lib.to_dict())
    overview = s.overview()
    assert overview["stale"] is True
    assert overview["total"] == 1


def test_diagnostics_flags_legacy_plugin(tmp_path, monkeypatch):
    (tmp_path / "plugins" / "backloggd-games").mkdir(parents=True)
    d = svc(tmp_path, monkeypatch).diagnostics()
    assert d["legacy_plugin"]["present"] is True


def test_set_account_imports_matching_legacy_cache(tmp_path, monkeypatch):
    legacy = tmp_path / "workspace" / "backloggd"
    legacy.mkdir(parents=True)
    (legacy / "backloggd_cache.json").write_text(
        json.dumps(
            {
                "user": "NemoKing",
                "lists": {"played": [{"id": "1", "slug": "hades", "title": "Hades", "rating": 9}]},
                "favorites": [],
            }
        ),
        encoding="utf-8",
    )
    s = svc(tmp_path, monkeypatch)
    monkeypatch.setattr(
        s,
        "preview_account",
        lambda v: {"username": "NemoKing", "display_name": "N", "avatar": None, "profile_url": "u"},
    )
    s.set_account("https://backloggd.com/u/NemoKing/")
    assert s.library_store.read({})["games"]["hades"]["rating"] == 9


from pathlib import Path as _Path

from backloggd_games import librarian as _librarian
from backloggd_games.auth import AuthManager
from backloggd_games.errors import error as _error
from backloggd_games.http import Response as _Response

FIXTURES = _Path(__file__).parent / "fixtures"


class _FakeAuthClient:
    def __init__(self, html):
        self.html = html
        self.cookies = {}

    def add_cookie(self, name, value, **kwargs):
        self.cookies[name] = value

    def get(self, url, headers=None):
        return _Response(200, "https://backloggd.com/", self.html, {})

    def delete(self, url, headers=None):
        return _Response(200, "https://backloggd.com/", "{}", {})

    def close(self):
        pass


def test_service_auth_delegates_and_status(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    s = Service(data_dir=tmp_path / "data")
    html = (FIXTURES / "logged_in_page.html").read_text(encoding="utf-8")
    s.auth = AuthManager(s.data_dir, client_factory=lambda: _FakeAuthClient(html))
    status = s.connect_manual("_backloggd_session=abc")
    assert status["connected"] is True and status["username"] == "NemoKing"
    assert s.auth_status()["user_id"] == 4242
    assert s.disconnect_auth()["connected"] is False


def test_service_browser_loader_injection_and_default(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    s = Service(data_dir=tmp_path / "data")
    loader = s._resolve_browser_loader()
    assert loader.__name__ == "read_backloggd_cookie_header"

    html = (FIXTURES / "logged_in_page.html").read_text(encoding="utf-8")
    s2 = Service(data_dir=tmp_path / "data2", browser_loader=lambda: "Cookie: _backloggd_session=x")
    s2.auth = AuthManager(
        s2.data_dir,
        client_factory=lambda: _FakeAuthClient(html),
        browser_loader=s2._resolve_browser_loader(),
    )
    status = s2.connect_browser()
    assert status["connected"] is True and status["source"] == "browser"

    def broken():
        raise _error("browser_unavailable", status=503)

    s3 = Service(data_dir=tmp_path / "data3", browser_loader=broken)
    with pytest.raises(PluginError) as exc:
        s3.connect_browser()
    assert exc.value.code == "browser_unavailable"


def test_service_never_exports_or_backs_up_session_secrets(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    s = Service(data_dir=tmp_path / "data")
    lib = build_library(
        Profile("u", "U", None, {}, []),
        {"played": [RawCard("1", "hades", "Hades", 9, None)]},
        [],
        "t",
    )
    s.library_store.write(lib.to_dict())
    s.update_config({})
    (s.data_dir / "session.json").write_text(
        json.dumps({"version": 1, "csrf_token": "SECRET-CSRF", "user_id": 1, "username": "u"}),
        encoding="utf-8",
    )
    (s.data_dir / "auth-cookies.txt").write_text("SECRET-COOKIE", encoding="utf-8")
    exported = s.export("json")[0].decode("utf-8")
    assert "SECRET-" not in exported
    assert "SECRET-" not in json.dumps(s.diagnostics())
    backup_name = s.create_backup()
    assert backup_name
    backup_text = (s.data_dir / backup_name).read_text(encoding="utf-8")
    assert "SECRET-" not in backup_text
    assert "SECRET-" not in s.library_store.path.read_text(encoding="utf-8")
    assert "SECRET-" not in s.config_path.read_text(encoding="utf-8")
    assert s.list_backups()["items"]
    assert "session.json" not in _librarian.DATA_FILES
    assert "auth-cookies.txt" not in _librarian.DATA_FILES


class _FakeSessionAuth:
    def __init__(self, user_id=4242, username="NemoKing"):
        self.session = {"user_id": user_id, "username": username, "csrf_token": "csrf"}

    def require_session(self):
        return dict(self.session)

    def user_id(self):
        return self.session["user_id"]

    def username(self):
        return self.session["username"]


class _FakeWriter:
    def __init__(self):
        self.calls = []
        self.error = None
        self.current = {
            "exists": True,
            "log_id": 9001,
            "playthrough_id": 7001,
            "playthrough_ids": [7001],
            "status": "completed",
            "flags": {
                "is_play": True,
                "is_playing": False,
                "is_backlog": False,
                "is_wishlist": False,
            },
            "game_liked": True,
            "playthrough": {"id": 7001, "rating": 9},
            "play_dates": [],
        }

    def apply(self, operation, params, game):
        self.calls.append((operation, dict(params), dict(game)))
        if self.error is not None:
            raise self.error
        if operation == "remove":
            return {"game": game, "removed": True, "log": {"exists": False, "playthrough_ids": []}}
        return {"game": game, "log": dict(self.current), "applied": True}

    def current_log(self, game_id):
        return dict(self.current)

    def resolve_game(self, query, *, slug=None, game_id=None):
        if query == "New Game":
            return {"id": "5", "slug": "new-game", "title": "New Game"}
        if query == "Ambiguous":
            raise _error(
                "game_ambiguous",
                status=400,
                query=query,
                names="A, B",
                candidates=[
                    {"id": "1", "slug": "a", "title": "A"},
                    {"id": "2", "slug": "b", "title": "B"},
                ],
            )
        if slug:
            title = "Hades II" if slug == "hades-ii" else slug
            return {"id": "6", "slug": slug, "title": title}
        raise _error("game_not_found", status=404, query=query or "")


def make_write_service(tmp_path, monkeypatch, *, confirm=False, favorite=True):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    s = Service(data_dir=tmp_path / "data", reconcile_delay=None)
    s.auth = _FakeSessionAuth()
    s._writer = _FakeWriter()
    favorites = [RawCard("1", "hades", "Hades", 9, None)] if favorite else []
    lib = build_library(
        Profile("NemoKing", "N", None, {}, favorites),
        {
            "played": [RawCard("1", "hades", "Hades", 9, None)],
            "completed": [RawCard("1", "hades", "Hades", 9, None)],
        },
        [],
        "2026-12-16T00:00:00+00:00",
    )
    s.library_store.write(lib.to_dict())
    s.update_config({"account": {"username": "NemoKing"}, "writes": {"confirmBots": confirm}})
    return s


def test_service_write_status_patches_library_and_records_state(tmp_path, monkeypatch):
    s = make_write_service(tmp_path, monkeypatch)
    result = s.write("status", "Hades", {"status": "backlog"})
    assert result["ok"] is True
    assert result["game"]["slug"] == "hades"
    operation, params, game = s._writer.calls[0]
    assert operation == "status" and params == {"status": "backlog"}
    assert game == {"id": "1", "slug": "hades", "title": "Hades"}
    lib = json.loads(s.library_store.path.read_text(encoding="utf-8"))
    assert lib["games"]["hades"]["lists"] == ["backlog"]
    assert lib["games"]["hades"]["statuses"] == []
    assert s._write_seq() == 1
    assert json.loads(s.history_store.path.read_text(encoding="utf-8"))["snapshots"]
    assert s.list_pending() == {"items": []}


def test_service_write_failure_leaves_library_untouched(tmp_path, monkeypatch):
    s = make_write_service(tmp_path, monkeypatch)
    before = s.library_store.path.read_bytes()
    s._writer.error = _error("write_failed", status=502)
    with pytest.raises(PluginError) as exc:
        s.write("rate", "Hades", {"rating": 10})
    assert exc.value.code == "write_failed"
    assert s.library_store.path.read_bytes() == before
    assert s._write_seq() == 0
    assert not s.history_store.path.exists()


def test_service_write_rate_favorite_remove_and_now_remove_missing_library(tmp_path, monkeypatch):
    s = make_write_service(tmp_path, monkeypatch)
    s.write("rate", "Hades", {"rating": 10})
    assert json.loads(s.library_store.path.read_text(encoding="utf-8"))["games"]["hades"]["rating"] == 10
    s.write("favorite", "Hades", {"favorite": False})
    lib = json.loads(s.library_store.path.read_text(encoding="utf-8"))
    assert lib["games"]["hades"]["favorite"] is False and lib["favorites"] == []
    result = s.write("remove", "Hades")
    assert result["removed"] is True
    lib = json.loads(s.library_store.path.read_text(encoding="utf-8"))
    assert "hades" not in lib["games"]
    assert s._write_seq() == 3


def test_service_current_log_and_ambiguous_resolution(tmp_path, monkeypatch):
    s = make_write_service(tmp_path, monkeypatch)
    detail = s.current_log("hades")
    assert detail["game"]["slug"] == "hades"
    assert detail["log"]["playthrough_id"] == 7001
    with pytest.raises(PluginError) as exc:
        s.write("status", "Ambiguous", {"status": "backlog"})
    assert exc.value.code == "game_ambiguous"
    assert len(exc.value.params["candidates"]) == 2
    added = s.write("add", "New Game", {"status": "wishlist"})
    assert added["game"]["slug"] == "new-game"
    lib = json.loads(s.library_store.path.read_text(encoding="utf-8"))
    assert "new-game" in lib["games"]


def test_service_submit_bot_write_confirmation_flow(tmp_path, monkeypatch):
    s = make_write_service(tmp_path, monkeypatch, confirm=False)
    direct = s.submit_bot_write("status", "Hades", {"status": "backlog"})
    assert direct["ok"] is True and len(s._writer.calls) == 1
    assert s.list_pending()["items"] == []

    s.update_config({"writes": {"confirmBots": True}})
    pending = s.submit_bot_write("favorite", "Hades", {"favorite": True})
    assert pending["ok"] is True
    item = pending["pending"]
    assert item["status"] == "pending" and item["user_id"] == 4242
    assert len(s._writer.calls) == 1
    assert s.list_pending()["items"][0]["id"] == item["id"]

    with pytest.raises(PluginError) as exc:
        s.submit_bot_write("status", "Unknown", {"status": "backlog"})
    assert exc.value.code == "game_not_found"

    approved = s.approve_pending(item["id"])
    assert approved["status"] == "done"
    assert len(s._writer.calls) == 2
    with pytest.raises(PluginError) as exc:
        s.approve_pending(item["id"])
    assert exc.value.code == "pending_conflict"

    second = s.submit_bot_write("rate", "Hades", {"rating": 8})["pending"]
    rejected = s.reject_pending(second["id"])
    assert rejected["status"] == "rejected"

    third = s.submit_bot_write("rate", "Hades", {"rating": 7})["pending"]
    s.auth = _FakeSessionAuth(user_id=999)
    with pytest.raises(PluginError) as exc:
        s.approve_pending(third["id"])
    assert exc.value.code == "auth_mismatch"
    assert s.pending.get(third["id"])["status"] == "pending"

    s.auth = _FakeSessionAuth(user_id=4242)
    s._writer.error = _error("write_unconfirmed", status=502)
    failed = s.approve_pending(third["id"])
    assert failed["status"] == "failed"
    assert failed["error"]["code"] == "write_unconfirmed"


def test_service_pending_expiry_and_reconcile_timer(tmp_path, monkeypatch):
    s = make_write_service(tmp_path, monkeypatch, confirm=True)
    item = s.submit_bot_write("rate", "Hades", {"rating": 7})["pending"]
    old = "2000-01-01T00:00:00+00:00"
    raw = json.loads(s.pending.path.read_text(encoding="utf-8"))
    raw["items"][0]["expires_at"] = old
    s.pending.path.write_text(json.dumps(raw), encoding="utf-8")
    with pytest.raises(PluginError) as exc:
        s.approve_pending(item["id"])
    assert exc.value.code == "pending_expired"


import backloggd_games.service as service_module


def test_write_explicit_slug_takes_precedence_over_query(tmp_path, monkeypatch):
    s = make_write_service(tmp_path, monkeypatch)
    result = s.write("status", "Hades", {"status": "backlog"}, slug="hades-ii")
    operation, params, game = s._writer.calls[0]
    assert operation == "status" and params == {"status": "backlog"}
    assert game == {"id": "6", "slug": "hades-ii", "title": "Hades II"}
    assert result["game"]["slug"] == "hades-ii"
    lib = json.loads(s.library_store.path.read_text(encoding="utf-8"))
    assert "completed" in lib["games"]["hades"]["lists"]
    assert lib["games"]["hades-ii"]["lists"] == ["backlog"]


def test_write_game_id_only_does_not_create_bogus_local_game(tmp_path, monkeypatch):
    s = make_write_service(tmp_path, monkeypatch)
    before_games = set(json.loads(s.library_store.path.read_text(encoding="utf-8"))["games"])
    result = s.write("add", None, {"status": "backlog"}, game_id="555")
    _operation, _params, game = s._writer.calls[0]
    assert game["id"] == "555"
    assert result["ok"] is True
    lib = json.loads(s.library_store.path.read_text(encoding="utf-8"))
    assert set(lib["games"]) == before_games
    assert all(str(item.get("id")) != "555" for item in lib["games"].values())


def test_service_auth_client_uses_configured_request_delay(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    s = Service(data_dir=tmp_path / "data")
    s.update_config({"data": {"requestDelayMs": 1234}})
    client = s.auth._new_client(tmp_path / "probe-cookies.txt")
    assert client.delay == 1.234


def test_service_save_library_from_sync_discards_stale_snapshot(tmp_path, monkeypatch):
    s = make_write_service(tmp_path, monkeypatch)
    current = s._library()
    start_seq = s._write_seq()
    assert s._save_library_from_sync(current, start_seq) is True
    s._bump_write_seq()
    patched_bytes = s.library_store.path.read_bytes()
    stale = build_library(
        Profile("NemoKing", "N", None, {}, []),
        {"played": [RawCard("1", "hades", "Old Title", 1, None)]},
        [],
        "old",
    )
    assert s._save_library_from_sync(stale, start_seq) is False
    assert s.library_store.path.read_bytes() == patched_bytes


def test_service_queue_reconcile_uses_timer_only_when_enabled(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    calls = []

    class FakeTimer:
        def __init__(self, delay, fn):
            calls.append((delay, fn))

        def start(self):
            calls.append("started")

    monkeypatch.setattr(service_module.threading, "Timer", FakeTimer)
    s = Service(data_dir=tmp_path / "data")
    s._queue_reconcile_sync()
    assert calls and calls[-1] == "started"
    s._reconcile_delay = None
    before = len(calls)
    s._queue_reconcile_sync()
    assert len(calls) == before
