import json
from pathlib import Path

import pytest

from backloggd_games import writes
from backloggd_games.errors import PluginError
from backloggd_games.library import build_library
from backloggd_games.scraper import Profile, RawCard

FIXTURES = Path(__file__).parent / "fixtures"


def load_json(name):
    return json.loads((FIXTURES / name).read_text(encoding="utf-8"))


def test_status_flags_cover_every_status():
    assert writes.status_flags("playing") == {
        "form": {"is_play": True, "is_playing": True, "is_backlog": False, "is_wishlist": False},
        "statuses": ["playing"],
        "lists": ["playing", "played"],
    }
    assert writes.status_flags("completed") == {
        "form": {"is_play": True, "is_playing": False, "is_backlog": False, "is_wishlist": False},
        "statuses": ["completed"],
        "lists": ["completed", "played"],
    }
    assert writes.status_flags("played")["statuses"] == []
    assert writes.status_flags("played")["lists"] == ["played"]
    assert writes.status_flags("backlog")["form"]["is_backlog"] is True
    assert writes.status_flags("wishlist")["form"]["is_wishlist"] is True
    with pytest.raises(PluginError) as exc:
        writes.status_flags("dropped")
    assert exc.value.code == "validation_error"


def test_normalize_operation_validation_matrix():
    assert writes.normalize_operation("add", {"status": "completed"}) == {
        "operation": "add",
        "params": {"status": "completed"},
    }
    assert writes.normalize_operation("status", {"status": "wishlist"})["params"]["status"] == "wishlist"
    assert writes.normalize_operation("rate", {"rating": 10})["params"]["rating"] == 10
    assert writes.normalize_operation("rate", {"rating": None})["params"]["rating"] is None
    assert writes.normalize_operation("rate", {"rating": ""})["params"]["rating"] is None
    assert writes.normalize_operation("favorite", {"favorite": True})["params"]["favorite"] is True
    assert writes.normalize_operation("remove", {})["params"] == {}
    for op, fields in [
        ("rate", {"rating": 0}),
        ("rate", {"rating": 11}),
        ("rate", {"rating": True}),
        ("favorite", {"favorite": "yes"}),
        ("status", {"status": "nope"}),
        ("fields", {}),
        ("fields", {"unknown": "x"}),
        ("", {}),
        ("bogus", {}),
    ]:
        with pytest.raises(PluginError) as exc:
            writes.normalize_operation(op, fields)
        assert exc.value.code == "validation_error"


def test_normalize_operation_fields():
    result = writes.normalize_operation(
        "fields",
        {
            "review": "Nice",
            "reviewSpoilers": True,
            "startDate": "2026-01-01",
            "finishDate": "",
            "platform": 6,
            "hours": 12,
            "minutes": 30,
        },
    )
    assert result["params"] == {
        "review": "Nice",
        "reviewSpoilers": True,
        "startDate": "2026-01-01",
        "finishDate": "",
        "platform": 6,
        "hours": 12,
        "minutes": 30,
    }
    with pytest.raises(PluginError):
        writes.normalize_operation("fields", {"startDate": "01/02/2026"})
    with pytest.raises(PluginError):
        writes.normalize_operation("fields", {"minutes": 60})
    with pytest.raises(PluginError):
        writes.normalize_operation("fields", {"hours": True})


def test_parse_log_edit_fixture_and_empty():
    parsed = writes.parse_log_edit(load_json("log_edit.json"))
    assert parsed["exists"] is True
    assert parsed["log_id"] == 9001
    assert parsed["playthrough_id"] == 7001
    assert parsed["playthrough_ids"] == [7001]
    assert parsed["status"] == "completed"
    assert parsed["flags"] == {
        "is_play": True,
        "is_playing": False,
        "is_backlog": False,
        "is_wishlist": False,
    }
    assert parsed["game_liked"] is True
    assert parsed["playthrough"]["rating"] == 9
    assert parsed["playthrough"]["review"] == "Great"
    assert parsed["playthrough"]["platform"] == 6
    assert parsed["play_dates"][0]["range_start_date"] == "2026-01-01"
    empty = writes.parse_log_edit({"game_log": {}, "playthroughs": []})
    assert empty["exists"] is False
    assert empty["log_id"] is None
    assert empty["playthrough_id"] is None
    assert empty["playthrough_ids"] == []
    with pytest.raises(PluginError) as exc:
        writes.parse_log_edit([])
    assert exc.value.code == "write_failed"


def test_build_log_form_preserves_fields_and_changes_status():
    current = writes.parse_log_edit(load_json("log_edit.json"))
    form = writes.build_log_form(current, "101", "status", {"status": "playing"})
    assert form["game_id"] == "101"
    assert form["modal_type"] == "full"
    assert form["log[id]"] == "9001"
    assert form["log[status]"] == "playing"
    assert form["log[is_play]"] == "true"
    assert form["log[is_playing]"] == "true"
    assert form["log[is_backlog]"] == "false"
    assert form["log[is_wishlist]"] == "false"
    assert form["log[game_liked]"] == "true"
    assert form["playthroughs[0][id]"] == "7001"
    assert form["playthroughs[0][rating]"] == "9"
    assert form["playthroughs[0][review]"] == "Great"
    assert form["playthroughs[0][platform]"] == "6"
    assert form["dates[-1][0][id]"] == "5"
    assert form["dates[-1][0][range_start_date]"] == "2026-01-01"
    assert form["dates[-1][0][edited]"] == "true"


def test_build_log_form_other_operations_preserve_status():
    current = writes.parse_log_edit(load_json("log_edit.json"))
    rated = writes.build_log_form(current, "101", "rate", {"rating": 10})
    assert rated["playthroughs[0][rating]"] == "10"
    assert rated["log[is_play]"] == "true" and rated["log[status]"] == "completed"
    cleared = writes.build_log_form(current, "101", "rate", {"rating": None})
    assert cleared["playthroughs[0][rating]"] == ""
    fav = writes.build_log_form(current, "101", "favorite", {"favorite": False})
    assert fav["log[game_liked]"] == "false"
    fields = writes.build_log_form(
        current,
        "101",
        "fields",
        {"review": "Updated", "startDate": "2026-03-01", "platform": 3},
    )
    assert fields["playthroughs[0][review]"] == "Updated"
    assert fields["playthroughs[0][start_date]"] == "2026-03-01"
    assert fields["playthroughs[0][platform]"] == "3"
    assert fields["playthroughs[0][rating]"] == "9"
    assert fields["log[status]"] == "completed"


def test_build_log_form_add_without_existing_log():
    empty = writes.parse_log_edit({"game_log": {}, "playthroughs": []})
    form = writes.build_log_form(empty, "101", "add", {"status": "backlog"})
    assert form["playthroughs[0][id]"] == "-1"
    assert form["log[is_backlog]"] == "true"
    assert form["log[is_play]"] == "false"
    with pytest.raises(PluginError):
        writes.build_log_form(empty, "101", "remove", {})


def test_parse_autocomplete_candidates():
    candidates = writes.parse_autocomplete(load_json("autocomplete.json"))
    assert candidates == [
        {"id": "101", "slug": "hades", "title": "Hades"},
        {"id": "102", "slug": "hades-ii", "title": "Hades II"},
    ]
    payload = {
        "suggestions": [
            {"data": {"id": 101, "slug": "hades", "title": "Hades"}},
            {"data": {"id": 101, "slug": "hades", "title": "Hades"}},
        ]
    }
    assert len(writes.parse_autocomplete(payload)) == 1


def test_patch_local_game_status_rate_favorite_add_remove():
    library = build_library(
        Profile("u", "U", None, {}, []),
        {
            "played": [RawCard("1", "hades", "Hades", 9, None)],
            "completed": [RawCard("1", "hades", "Hades", 9, None)],
        },
        [],
        "t",
    )
    game = {"id": "1", "slug": "hades", "title": "Hades"}
    updated = writes.patch_local_game(library, game, "status", {"status": "backlog"})
    assert updated.statuses == []
    assert "backlog" in updated.lists and "completed" not in updated.lists
    writes.patch_local_game(library, game, "rate", {"rating": 10})
    assert library.games["hades"].rating == 10
    writes.patch_local_game(library, game, "favorite", {"favorite": True})
    assert library.games["hades"].favorite is True
    assert "hades" in library.favorites
    writes.patch_local_game(library, game, "favorite", {"favorite": False})
    assert library.games["hades"].favorite is False
    assert "hades" not in library.favorites
    writes.patch_local_game(library, game, "fields", {"review": "x"})
    assert library.games["hades"].rating == 10
    new_game = {"id": "2", "slug": "celeste", "title": "Celeste"}
    created = writes.patch_local_game(library, new_game, "add", {"status": "wishlist"})
    assert created.slug == "celeste"
    assert created.url == "https://backloggd.com/games/celeste/"
    assert "wishlist" in created.lists
    writes.patch_local_game(library, new_game, "remove", {})
    assert "celeste" not in library.games
