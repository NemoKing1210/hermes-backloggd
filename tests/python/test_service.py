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
    assert h["configured"] is False and h["has_library"] is False and h["version"] == "1.0.0"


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
