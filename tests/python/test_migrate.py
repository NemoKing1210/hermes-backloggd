import json

from backloggd_games.migrate import migrate_legacy
from backloggd_games.storage import JsonStore


def cache(tmp_path, user="NemoKing"):
    legacy = tmp_path / "workspace" / "backloggd"
    legacy.mkdir(parents=True)
    (legacy / "backloggd_cache.json").write_text(
        json.dumps(
            {
                "user": user,
                "synced_at": "2026-01-01 10:00:00",
                "lists": {
                    "played": [
                        {
                            "id": "1",
                            "slug": "hades",
                            "title": "Hades",
                            "rating": 9,
                            "cover": "https://c/h.jpg",
                        }
                    ],
                    "completed": [
                        {
                            "id": "1",
                            "slug": "hades",
                            "title": "Hades",
                            "rating": 9,
                            "cover": "https://c/h.jpg",
                        }
                    ],
                },
                "order": {"played_slugs": {"hades": 0}, "played": {"1": 0}},
                "favorites": [{"slug": "hades", "id": "1", "title": "Hades"}],
            }
        )
    )
    return legacy


def test_imports_matching_account(tmp_path):
    lib = JsonStore(tmp_path / "library.json")
    state = JsonStore(tmp_path / "state.json")
    assert migrate_legacy(cache(tmp_path), lib, state, "nemoking") is True
    data = json.loads((tmp_path / "library.json").read_text())
    assert data["games"]["hades"]["rating"] == 9
    assert data["games"]["hades"]["favorite"] is True
    assert json.loads((tmp_path / "state.json").read_text())["migrated_from_legacy"] is True


def test_skips_other_account(tmp_path):
    lib = JsonStore(tmp_path / "library.json")
    assert (
        migrate_legacy(cache(tmp_path, "someone"), lib, JsonStore(tmp_path / "s.json"), "other")
        is False
    )
    assert not (tmp_path / "library.json").exists()


def test_never_overwrites_newer_library(tmp_path):
    lib = JsonStore(tmp_path / "library.json")
    lib.write({"version": 1, "games": {"new": {"title": "New"}}})
    migrate_legacy(cache(tmp_path), lib, JsonStore(tmp_path / "s.json"), "NemoKing")
    assert "new" in json.loads((tmp_path / "library.json").read_text())["games"]


def test_corrupt_legacy_cache_is_ignored(tmp_path):
    legacy = tmp_path / "workspace" / "backloggd"
    legacy.mkdir(parents=True)
    (legacy / "backloggd_cache.json").write_text("{oops")
    assert (
        migrate_legacy(legacy, JsonStore(tmp_path / "l.json"), JsonStore(tmp_path / "s.json"), "x")
        is False
    )
