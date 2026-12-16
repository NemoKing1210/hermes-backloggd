import time
from datetime import UTC, datetime, timedelta

from backloggd_games import service as service_module
from backloggd_games.auto_sync import auto_sync_due, parse_iso
from backloggd_games.service import Service

NOW = datetime(2026, 12, 17, 12, 0, tzinfo=UTC)


def make_service(tmp_path, monkeypatch, **kwargs):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    return Service(data_dir=tmp_path / "data", **kwargs)


def test_auto_sync_due_handles_off_missing_and_intervals():
    assert auto_sync_due("off", None, NOW) is False
    assert auto_sync_due("nope", None, NOW) is False
    assert auto_sync_due("daily", None, NOW) is True
    assert auto_sync_due("daily", "not-a-date", NOW) is True
    assert auto_sync_due("daily", (NOW - timedelta(hours=23)).isoformat(), NOW) is False
    assert auto_sync_due("daily", (NOW - timedelta(hours=24)).isoformat(), NOW) is True
    assert auto_sync_due("6h", (NOW - timedelta(hours=6)).isoformat(), NOW) is True
    assert auto_sync_due("weekly", (NOW - timedelta(days=7)).isoformat(), NOW) is True
    assert parse_iso("2026-12-17T12:00:00Z") == NOW
    assert parse_iso(None) is None


def test_maybe_run_scheduled_sync_respects_config_and_staleness(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    started = []
    monkeypatch.setattr(service, "start_sync", lambda: started.append(True) or {"running": True})

    assert service.maybe_run_scheduled_sync(NOW) is False
    assert started == []

    service.update_config({"data": {"autoSync": "off"}})
    assert service.maybe_run_scheduled_sync(NOW) is False

    service.update_config({"data": {"autoSync": "daily"}, "account": {"username": "Nemo"}})
    assert service.maybe_run_scheduled_sync(NOW) is True
    assert started == [True]


def test_maybe_run_scheduled_sync_skips_fresh_library(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    service.update_config({"data": {"autoSync": "daily"}, "account": {"username": "Nemo"}})
    started = []
    monkeypatch.setattr(service, "start_sync", lambda: started.append(True) or {"running": True})
    service.library_store.write(
        {
            "version": 1,
            "account": {},
            "games": {},
            "synced_at": (NOW - timedelta(hours=1)).isoformat(),
        }
    )
    assert service.maybe_run_scheduled_sync(NOW) is False
    assert started == []


def test_maybe_run_scheduled_sync_ignores_running_or_failing_sync(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    service.update_config({"data": {"autoSync": "daily"}, "account": {"username": "Nemo"}})
    monkeypatch.setattr(service, "start_sync", lambda: (_ for _ in ()).throw(RuntimeError("boom")))
    assert service.maybe_run_scheduled_sync(NOW) is False

    monkeypatch.setattr(service, "start_sync", lambda: {"running": True})
    monkeypatch.setattr(service, "sync_status", lambda: {"running": True})
    assert service.maybe_run_scheduled_sync(NOW) is False


def test_auto_sync_worker_ticks_and_stops(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch, auto_sync_worker=True, auto_sync_interval=0.01)
    ticks = []
    monkeypatch.setattr(service, "maybe_run_scheduled_sync", lambda now=None: ticks.append(now) or False)
    try:
        deadline = time.time() + 2
        while not ticks and time.time() < deadline:
            time.sleep(0.01)
        assert ticks
    finally:
        service.stop_auto_sync_worker()
    assert service._auto_stop.is_set()


def test_get_service_stops_the_previous_worker_on_profile_switch(tmp_path, monkeypatch):
    monkeypatch.setattr(service_module, "_SERVICE", None)
    try:
        monkeypatch.setenv("HERMES_HOME", str(tmp_path / "a"))
        first = service_module.get_service()
        assert first._auto_stop.is_set() is False
        monkeypatch.setenv("HERMES_HOME", str(tmp_path / "b"))
        second = service_module.get_service()
        assert first._auto_stop.is_set() is True
        assert second is not first
        second.stop_auto_sync_worker()
    finally:
        if service_module._SERVICE is not None:
            service_module._SERVICE.stop_auto_sync_worker()
        monkeypatch.setattr(service_module, "_SERVICE", None)
