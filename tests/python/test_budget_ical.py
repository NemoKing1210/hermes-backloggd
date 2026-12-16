from datetime import date

from backloggd_games import budget, ical
from backloggd_games.library import build_library
from backloggd_games.scraper import Profile, RawCard
from backloggd_games.service import Service


def make_service(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    service = Service(data_dir=tmp_path / "data")
    lib = build_library(
        Profile("Nemo", "Nemo", None, {}, []),
        {
            "completed": [RawCard("1", "hades", "Hades", 9, None)],
            "played": [RawCard("1", "hades", "Hades", 9, None)],
            "backlog": [
                RawCard("2", "celeste", "Celeste", None, None),
                RawCard("3", "short-hike", "A Short Hike", None, None),
            ],
            "wishlist": [RawCard("4", "silksong", "Hollow Knight: Silksong", None, None)],
        },
        [],
        "2026-12-16T00:00:00+00:00",
    )
    service.library_store.write(lib.to_dict())
    hltb = {
        "hades": {"v": 1, "at": "2026-12-16T00:00:00+00:00", "ttl": 999999999, "data": {"main": 21.0}},
        "celeste": {"v": 1, "at": "2026-12-16T00:00:00+00:00", "ttl": 999999999, "data": {"main": 8.0}},
        "a short hike": {"v": 1, "at": "2026-12-16T00:00:00+00:00", "ttl": 999999999, "data": {"main": 1.5}},
    }
    service.hltb_store.write(hltb)
    return service


def test_budget_uses_hltb_main_story_and_reports_coverage(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    result = budget.compute_budget(service._library(), service._cache_data(service.hltb_store))
    assert result["backlog"]["games"] == 2
    assert result["backlog"]["covered"] == 2
    assert result["backlog"]["hours"] == 9.5
    assert result["completed"]["hours"] == 21.0
    assert result["wishlist"]["hours"] == 0
    assert result["coverage"] == {"with_hltb": 3, "total": 4}
    assert {bucket["id"] for bucket in result["buckets"]} == {"short", "medium", "long"}

    stats = service.stats()
    assert stats["budget"]["backlog"]["hours"] == 9.5


def test_ical_parses_steam_dates_and_generates_wishlist_calendar(tmp_path, monkeypatch):
    assert ical.parse_release_date("17 Sep, 2020") == date(2020, 9, 17)
    assert ical.parse_release_date("Sep 17, 2020") == date(2020, 9, 17)
    assert ical.parse_release_date("2020-09-17") == date(2020, 9, 17)
    assert ical.parse_release_date("Coming soon") is None

    service = make_service(tmp_path, monkeypatch)
    service.steam_store.write(
        {
            "game:1:us:en:hollow knight silksong": {
                "v": 1,
                "at": "2026-12-16T00:00:00+00:00",
                "kind": "game",
                "data": {"release": "17 Sep, 2020"},
            }
        }
    )
    text = service.wishlist_ics()
    assert "BEGIN:VCALENDAR" in text and "END:VCALENDAR" in text
    assert "DTSTART;VALUE=DATE:20200917" in text
    assert "SUMMARY:Hollow Knight: Silksong" in text
    assert "UID:silksong@hermes-backloggd" in text
    assert text.endswith("\r\n")
