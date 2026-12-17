import json

import pytest

from backloggd_games.errors import PluginError
from backloggd_games.http import Response
from backloggd_games.library import build_library
from backloggd_games.scraper import Profile, RawCard
from backloggd_games.storage import JsonStore
from backloggd_games.sync import SyncEngine


class FakeScraperClient:
    def __init__(self, pages):
        self.pages = pages
        self.urls = []

    def get(self, url, headers=None):
        self.urls.append(url)
        for key, body in self.pages.items():
            if key in url:
                return Response(200, url, body, {})
        return Response(404, url, "", {})


PROFILE = Profile("u", "U", None, {"played": 1}, [])


def make_engine(tmp_path, monkeypatch, pages, profile=None):
    events = []
    eng = SyncEngine(
        tmp_path,
        client_factory=lambda: FakeScraperClient(pages),
        library_store=JsonStore(tmp_path / "library.json"),
        state_store=JsonStore(tmp_path / "state.json"),
        emit=events.append,
    )
    monkeypatch.setattr("backloggd_games.sync.fetch_profile", lambda c, u: profile or PROFILE)
    return eng, events


def test_successful_sync_writes_library(tmp_path, monkeypatch):
    pages = {"game_status:completed": "<html></html>", "by/last_played": "<html></html>"}
    eng, events = make_engine(tmp_path, monkeypatch, pages)
    monkeypatch.setattr(
        "backloggd_games.sync.fetch_list", lambda *a, **k: [RawCard("1", "hades", "Hades", 9, None)]
    )
    eng.start()
    eng._thread.join(timeout=5)
    lib = json.loads((tmp_path / "library.json").read_text())
    assert lib["games"]["hades"]["title"] == "Hades"
    assert eng.status()["phase"] == "done"
    assert any(e["event"] == "sync.done" for e in events)


def test_failure_keeps_previous_library(tmp_path, monkeypatch):
    store = JsonStore(tmp_path / "library.json")
    store.write({"version": 1, "games": {"old": {"title": "Old"}}})
    eng = SyncEngine(
        tmp_path,
        client_factory=lambda: None,
        library_store=store,
        state_store=JsonStore(tmp_path / "state.json"),
        emit=lambda e: None,
    )
    monkeypatch.setattr(
        "backloggd_games.sync.fetch_profile",
        lambda c, u: (_ for _ in ()).throw(PluginError("network_error")),
    )
    eng.start()
    eng._thread.join(timeout=5)
    assert json.loads((tmp_path / "library.json").read_text())["games"]["old"]["title"] == "Old"
    assert eng.status()["phase"] == "error"


def test_second_start_rejected(tmp_path, monkeypatch):
    eng, _ = make_engine(tmp_path, monkeypatch, {})
    monkeypatch.setattr("backloggd_games.sync.fetch_list", lambda *a, **k: [])
    eng.start()
    with pytest.raises(PluginError) as e:
        eng.start()
    assert e.value.code == "sync_in_progress"
    eng._thread.join(timeout=5)


def test_cancel_stops_between_lists(tmp_path, monkeypatch):
    eng, _ = make_engine(tmp_path, monkeypatch, {})

    def slow_fetch(*a, **k):
        eng.request_cancel()
        return []

    monkeypatch.setattr("backloggd_games.sync.fetch_list", slow_fetch)
    eng.start()
    eng._thread.join(timeout=5)
    assert eng.status()["phase"] == "error"
    assert eng.status()["error"]["code"] in ("sync_cancelled", "network_error")


def test_stale_sync_discards_result_and_restarts(tmp_path, monkeypatch):
    import time

    store = JsonStore(tmp_path / "library.json")
    patched = build_library(
        Profile("u", "U", None, {}, []),
        {"played": [RawCard("1", "hades", "Patched", 10, None)]},
        [],
        "t",
    )
    store.write(patched.to_dict())
    seq = {"value": 0}
    events = []
    calls = {"profile": 0}

    def fake_profile(client, username):
        calls["profile"] += 1
        if calls["profile"] == 1:
            seq["value"] = 1
            return PROFILE
        raise PluginError("network_error")

    eng = SyncEngine(
        tmp_path,
        client_factory=lambda: FakeScraperClient({"by/last_played": "<html></html>"}),
        library_store=store,
        state_store=JsonStore(tmp_path / "state.json"),
        emit=events.append,
        write_seq_getter=lambda: seq["value"],
    )
    monkeypatch.setattr("backloggd_games.sync.fetch_profile", fake_profile)
    monkeypatch.setattr(
        "backloggd_games.sync.fetch_list", lambda *a, **k: [RawCard("1", "hades", "New", 1, None)]
    )
    eng.start()
    deadline = time.time() + 5
    while time.time() < deadline:
        if calls["profile"] >= 2 and not eng.status()["running"]:
            break
        time.sleep(0.01)
    assert calls["profile"] >= 2
    assert any(event["event"] == "sync.stale" for event in events)
    lib = json.loads((tmp_path / "library.json").read_text())
    assert lib["games"]["hades"]["title"] == "Patched"
    assert lib["games"]["hades"]["rating"] == 10
