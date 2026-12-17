from backloggd_games import history
from backloggd_games.library import build_library
from backloggd_games.scraper import Profile, RawCard
from backloggd_games.service import Service


def make_library(
    rating=9,
    completed=("hades",),
    backlog=("celeste",),
    synced="2026-12-16T00:00:00+00:00",
):
    played = [RawCard("1", "hades", "Hades", rating, None)]
    lists = {"played": played, "completed": played} if completed else {"played": played}
    if backlog:
        lists["backlog"] = [RawCard("2", slug, slug.title(), None, None) for slug in backlog]
    return build_library(Profile("Nemo", "Nemo", None, {}, []), lists, [], synced)


def test_snapshot_diff_and_insights():
    before = history.snapshot_from_library(make_library())
    after_lib = make_library(
        rating=10,
        backlog=("celeste", "hollow-knight"),
        synced="2026-12-17T00:00:00+00:00",
    )
    after = history.snapshot_from_library(after_lib)
    diff = history.diff_snapshots(before, after)
    assert [item["slug"] for item in diff["added"]] == ["hollow-knight"]
    assert diff["rating_changed"] == [{"slug": "hades", "title": "Hades", "from": 9, "to": 10}]
    assert before["totals"]["backlog"] == 1
    assert after["totals"]["backlog"] == 2

    insights = history.insights(before, after)
    codes = {item["code"] for item in insights}
    assert "backlog_grew" in codes
    assert "rating_up" in codes


def test_diff_detects_completed_dropped_and_favorite_changes():
    before = history.snapshot_from_library(make_library(completed=(), backlog=("celeste",)))
    after_lib = build_library(
        Profile("Nemo", "Nemo", None, {}, [RawCard("2", "celeste", "Celeste", 8, None)]),
        {
            "played": [RawCard("1", "hades", "Hades", 9, None)],
            "completed": [RawCard("1", "hades", "Hades", 9, None)],
            "abandoned": [RawCard("2", "celeste", "Celeste", 8, None)],
        },
        [],
        "2026-12-17T00:00:00+00:00",
    )
    after = history.snapshot_from_library(after_lib)
    diff = history.diff_snapshots(before, after)
    assert [item["slug"] for item in diff["completed"]] == ["hades"]
    assert [item["slug"] for item in diff["dropped"]] == ["celeste"]
    assert [item["slug"] for item in diff["favorite_added"]] == ["celeste"]


def test_service_records_snapshots_and_exposes_history(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    service = Service(data_dir=tmp_path / "data")
    first = make_library()
    service.library_store.write(first.to_dict())
    history_view = service.history()
    assert len(history_view["snapshots"]) == 1
    assert history_view["latest_diff"] is None
    assert history_view["snapshots"][0]["total"] == 2

    second = make_library(
        rating=8,
        backlog=("celeste", "hollow-knight"),
        synced="2026-12-17T00:00:00+00:00",
    )
    service.library_store.write(second.to_dict())
    service.record_snapshot()
    view = service.history()
    assert len(view["snapshots"]) == 2
    assert view["snapshots"][-1]["total"] == 3
    assert [item["slug"] for item in view["latest_diff"]["added"]] == ["hollow-knight"]
    assert "snapshots" in view and "insights" in view

    # Recording the same sync twice is deduplicated.
    service.record_snapshot()
    assert len(service.history()["snapshots"]) == 2


def test_local_write_snapshot_is_not_deduplicated_by_same_synced_at():
    from backloggd_games import history
    from backloggd_games.library import build_library
    from backloggd_games.scraper import Profile, RawCard

    lib = build_library(
        Profile("u", "U", None, {}, []), {"played": [RawCard("1", "hades", "Hades", 9, None)]}, [], "t"
    )
    first = history.snapshot_from_library(lib, captured_at="2026-01-01T00:00:00+00:00")
    lib.games["hades"].rating = 10
    second = history.snapshot_from_library(lib, captured_at="2026-01-01T00:01:00+00:00")
    snapshots = history.add_snapshot(history.add_snapshot([], first), second)
    assert len(snapshots) == 2
