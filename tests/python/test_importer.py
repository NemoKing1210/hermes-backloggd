import json

import pytest

from backloggd_games import importer
from backloggd_games.errors import PluginError
from backloggd_games.library import build_library
from backloggd_games.scraper import Profile, RawCard
from backloggd_games.service import Service

NOW = "2026-12-17T12:00:00+00:00"


def make_library():
    return build_library(
        Profile("Nemo", "Nemo", None, {}, []),
        {
            "completed": [RawCard("1", "hades", "Hades", 9, None)],
            "played": [RawCard("1", "hades", "Hades", 9, None)],
            "backlog": [RawCard("2", "celeste", "Celeste", None, None)],
        },
        [],
        NOW,
    )


def test_parse_json_library_export_and_bare_list():
    library = make_library()
    items = importer.parse_import_payload(json.dumps(library.to_dict()))
    assert {item["slug"] for item in items} == {"hades", "celeste"}

    bare = importer.parse_import_payload([{"title": "New Game", "rating": 8}])
    assert bare == [{"title": "New Game", "rating": 8}]


def test_parse_csv_export_and_formula_unprotection():
    csv_text = (
        "title,rating,statuses,lists,favorite,url\n"
        "Hades,9,completed,completed;played,true,https://backloggd.com/games/hades/\n"
        "'=SUM(A1),,,backlog,false,https://backloggd.com/games/calc/\n"
    )
    items = importer.parse_import_payload(csv_text, format="csv")
    assert items[0]["title"] == "Hades"
    assert items[0]["slug"] == "hades"
    assert items[0]["rating"] == 9
    assert items[0]["statuses"] == ["completed"]
    assert items[0]["lists"] == ["completed", "played"]
    assert items[0]["favorite"] is True
    assert items[1]["title"] == "=SUM(A1)"


def test_parse_rejects_invalid_and_oversized_payloads():
    with pytest.raises(PluginError) as exc:
        importer.parse_import_payload("{oops")
    assert exc.value.code == "import_invalid"
    with pytest.raises(PluginError) as exc:
        importer.parse_import_payload("foo,bar\nx,1\n", format="csv")
    assert exc.value.code == "import_invalid"
    with pytest.raises(PluginError) as exc:
        importer.parse_import_payload("x" * (importer.MAX_IMPORT_CHARS + 1))
    assert exc.value.code == "import_too_large"
    with pytest.raises(PluginError) as exc:
        importer.parse_import_payload([{"title": "x"}] * (importer.MAX_IMPORT_ENTRIES + 1))
    assert exc.value.code == "import_too_many"


def test_plan_merge_updates_creates_and_reports_errors():
    existing = make_library().to_dict()
    items = [
        {"title": "Hades", "slug": "hades", "rating": 10, "favorite": True},
        {"title": "New Game", "slug": "new-game", "rating": 7, "lists": ["backlog"]},
        {"title": "", "slug": "bad"},
        {"title": "Bad Rating", "rating": 99},
    ]
    plan = importer.plan_import(existing, items, mode="merge", now=NOW)
    games = plan["library"]["games"]
    assert games["hades"]["rating"] == 10
    assert games["hades"]["favorite"] is True
    assert games["hades"]["statuses"] == ["completed"]
    assert games["new-game"]["title"] == "New Game"
    assert games["new-game"]["url"] == "https://backloggd.com/games/new-game/"
    assert plan["counts"] == {"created": 1, "updated": 1, "skipped": 2}
    codes = {error["index"]: error["code"] for error in plan["errors"]}
    assert codes == {2: "validation_error", 3: "validation_error"}
    assert plan["library"]["counts"]["total"] == 3


def test_plan_replace_drops_existing_games_and_rejects_duplicates():
    existing = make_library().to_dict()
    items = [
        {"title": "Only One", "slug": "only", "rating": 8},
        {"title": "Duplicate", "slug": "only"},
    ]
    plan = importer.plan_import(existing, items, mode="replace", now=NOW)
    assert list(plan["library"]["games"]) == ["only"]
    assert plan["counts"]["created"] == 1
    assert plan["errors"][0]["code"] == "validation_error"


def test_service_import_preview_apply_and_backup(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    service = Service(data_dir=tmp_path / "data")
    service.library_store.write(make_library().to_dict())

    preview = service.import_library(
        json.dumps({"games": {"hades": {"title": "Hades", "rating": 5}}}),
        preview=True,
    )
    assert preview["applied"] is False
    assert service._library().games["hades"].rating == 9

    applied = service.import_library(
        json.dumps({"games": {"hades": {"title": "Hades", "rating": 5}}}),
        preview=False,
    )
    assert applied["applied"] is True
    assert applied["updated"] == 1
    assert applied["backup"]
    assert service._library().games["hades"].rating == 5
    assert service.list_backups()["items"]
    assert service.history()["snapshots"]


def test_service_export_protects_formula_cells_and_backups_restore(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    service = Service(data_dir=tmp_path / "data")
    lib = build_library(
        Profile("Nemo", "Nemo", None, {}, []),
        {"played": [RawCard("1", "calc", "=SUM(A1)", 8, None)]},
        [],
        NOW,
    )
    service.library_store.write(lib.to_dict())
    body, _media, _name = service.export("csv")
    assert b"'=SUM(A1)" in body

    backup = service.create_backup()
    service.library_store.write(make_library().to_dict())
    service.restore_backup(backup)
    assert service._library().games["calc"].title == "=SUM(A1)"
    service.delete_backup(backup)
    assert service.list_backups()["items"] == []

    with pytest.raises(PluginError) as exc:
        service.restore_backup("../evil.json")
    assert exc.value.code == "backup_not_found"


def test_bom_csv_and_non_latin_slugs_are_distinct():
    from backloggd_games import importer

    entries = importer.parse_import_payload("\ufefftitle\nゼルダ\nマリオ\n", format="csv")
    assert [entry["slug"] for entry in entries] != ["game", "game"]
    assert len({entry["slug"] for entry in entries}) == 2
    assert all(entry["slug"].startswith("game-") for entry in entries)


def test_imported_urls_are_canonical_backloggd_urls():
    from backloggd_games import importer

    plan = importer.plan_import(
        {"games": {}},
        [{"title": "Hades", "slug": "hades", "url": "file:///etc/passwd"}],
        mode="merge",
        now="2026-01-01T00:00:00+00:00",
    )
    assert plan["library"]["games"]["hades"]["url"] == "https://backloggd.com/games/hades/"
