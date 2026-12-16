import pytest

from backloggd_games.errors import PluginError
from backloggd_games.library import build_library
from backloggd_games.scraper import Profile, RawCard
from backloggd_games.service import Service


def make_service(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    service = Service(data_dir=tmp_path / "data")
    lib = build_library(
        Profile("Nemo", "Nemo", None, {}, []),
        {"backlog": [RawCard("1", "hades", "Hades", 9, None)]},
        [],
        "2026-12-16T00:00:00+00:00",
    )
    service.library_store.write(lib.to_dict())
    return service


def test_overlay_roundtrip_and_merge_into_game_rows(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    personal = service.save_overlay(
        "hades",
        {
            "note": "  Finish the epilogue  ",
            "tags": ["Cozy", "roguelike", "cozy", "", "  night  "],
            "queue": True,
            "completed_at": "2026-12-01",
        },
    )
    assert personal["note"] == "Finish the epilogue"
    assert personal["tags"] == ["Cozy", "roguelike", "night"]
    assert personal["queue"] is True
    assert personal["completed_at"] == "2026-12-01"
    assert personal["updated_at"]

    detail = service.game("hades")
    assert detail["game"]["personal"]["note"] == "Finish the epilogue"
    page = service.games({"section": "backlog"})
    assert page["items"][0]["personal"]["queue"] is True

    # Rewriting the library (a sync) must not lose local overlay data.
    service.library_store.write(service._library().to_dict())
    assert service.game("hades")["game"]["personal"]["tags"] == ["Cozy", "roguelike", "night"]


def test_overlay_validation_and_empty_clears(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    with pytest.raises(PluginError) as exc:
        service.save_overlay("missing", {"note": "x"})
    assert exc.value.code == "game_not_found"

    with pytest.raises(PluginError) as exc:
        service.save_overlay("hades", {"tags": "not-a-list"})
    assert exc.value.code == "validation_error"
    assert exc.value.params["field"] == "tags"

    with pytest.raises(PluginError) as exc:
        service.save_overlay("hades", {"completed_at": "yesterday"})
    assert exc.value.params["field"] == "completed_at"

    with pytest.raises(PluginError) as exc:
        service.save_overlay("hades", {"tags": [str(i) for i in range(11)]})
    assert exc.value.params["field"] == "tags"

    service.save_overlay("hades", {"note": "x"})
    cleared = service.save_overlay("hades", {"note": "", "tags": [], "queue": False, "completed_at": None})
    assert cleared is None
    assert service.game("hades")["game"]["personal"] is None


def test_overlay_delete_moves_to_trash_and_restores(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    service.save_overlay("hades", {"note": "keep me", "tags": ["rpg"]})
    service.delete_overlay("hades")
    assert service.game("hades")["game"]["personal"] is None

    items = service.trash()["items"]
    assert len(items) == 1
    trash_id = items[0]["id"]
    assert items[0]["slug"] == "hades"

    restored = service.restore_trash(trash_id)
    assert restored["slug"] == "hades"
    assert service.game("hades")["game"]["personal"]["note"] == "keep me"
    assert service.trash()["items"] == []

    service.delete_overlay("hades")
    second = service.trash()["items"][0]["id"]
    service.delete_trash(second)
    assert service.trash()["items"] == []

    with pytest.raises(PluginError) as exc:
        service.restore_trash("nope")
    assert exc.value.code == "trash_not_found"
