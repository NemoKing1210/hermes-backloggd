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

from backloggd_games.auth import AuthManager
from backloggd_games.errors import error as _error
from backloggd_games.http import Response as _Response
from backloggd_games import librarian as _librarian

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
