import json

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
