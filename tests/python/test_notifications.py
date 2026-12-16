from datetime import date

import pytest

from backloggd_games import config, notifications, notifications_cli
from backloggd_games.errors import PluginError, error
from backloggd_games.library import build_library
from backloggd_games.scraper import Profile, RawCard
from backloggd_games.service import Service

TODAY = date(2026, 12, 17)


def make_service(tmp_path, monkeypatch, *, bridge=None, synced_at="2026-12-16T00:00:00+00:00"):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    service = Service(data_dir=tmp_path / "data", gateway_bridge=bridge)
    service.update_config({"account": {"username": "Nemo"}})
    lib = build_library(
        Profile("Nemo", "Nemo", None, {}, []),
        {
            "backlog": [RawCard("1", "hades", "Hades", 9, None)],
            "played": [RawCard("2", "celeste", "Celeste", 9, None)],
            "completed": [RawCard("2", "celeste", "Celeste", 9, None)],
        },
        [],
        synced_at,
    )
    service.library_store.write(lib.to_dict())
    return service


class FakeBridge:
    def __init__(self):
        self.jobs = []
        self.removed = 0
        self.sent = []
        self.status_data = {
            "available": True,
            "error": None,
            "job": None,
            "targets": [{"id": "telegram:42", "name": "Family chat", "platform": "telegram"}],
            "gateway": {"running": True, "connected": True, "state": "connected"},
        }

    def status(self):
        return dict(self.status_data)

    def sync_job(self, time_value, target, schedule="weekly", weekday=0):
        self.jobs.append((time_value, target, schedule, weekday))
        self.status_data["job"] = {
            "name": "hermes-backloggd-notifications",
            "enabled": True,
            "schedule": "0 9 * * 1",
        }
        return self.status_data["job"]

    def remove_job(self):
        self.removed += 1
        self.status_data["job"] = None
        return True

    def send(self, target, message):
        self.sent.append((target, message))
        return {"ok": True}


def test_notification_config_normalizes_time_target_and_schedule():
    defaults = config.normalize_config({})["notifications"]
    assert defaults == {
        "enabled": False,
        "time": "09:00",
        "schedule": "weekly",
        "weekday": 0,
        "target": "telegram",
        "includeSuggestions": True,
        "includeStale": True,
    }
    c = config.normalize_config(
        {
            "notifications": {
                "enabled": True,
                "time": "25:99",
                "schedule": "yearly",
                "weekday": 99,
                "target": "bad target!",
                "includeSuggestions": "no",
                "includeStale": False,
            }
        }
    )["notifications"]
    assert c["enabled"] is True
    assert c["time"] == "09:00"
    assert c["schedule"] == "weekly"
    assert c["weekday"] == 6
    assert c["target"] == "telegram"
    assert c["includeSuggestions"] is True
    assert c["includeStale"] is False
    assert config.is_valid_time("08:30") is True
    assert config.is_valid_time("8:30") is False
    assert config.is_valid_target("telegram:42") is True
    assert config.is_valid_target("nope space") is False


def test_schedule_expression_daily_and_weekly():
    assert notifications.schedule_expression("09:05", None) == "5 9 * * *"
    assert notifications.schedule_expression("09:05", 0) == "5 9 * * 1"
    assert notifications.schedule_expression("18:00", 6) == "0 18 * * 0"


def test_digest_includes_warnings_and_suggestions_and_respects_flags(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch, synced_at="2000-01-01T00:00:00+00:00")
    text = notifications.build_digest(service, TODAY)
    assert "Hades" in text
    assert "Backloggd" in text or "stale" in text.lower() or "synced" in text.lower()
    service.update_config({"notifications": {"includeSuggestions": False, "includeStale": False}})
    assert notifications.build_digest(service, TODAY) == ""

    service.update_config({"notifications": {"includeSuggestions": True, "includeStale": False}})
    assert "Hades" in notifications.build_digest(service, TODAY)
    assert notifications_cli.run(service, TODAY) == notifications.build_digest(service, TODAY)


def test_notifications_status_save_and_test_with_bridge(tmp_path, monkeypatch):
    bridge = FakeBridge()
    service = make_service(tmp_path, monkeypatch, bridge=bridge)
    status = service.notifications_status()
    assert status["available"] is True
    assert status["enabled"] is False
    assert status["preview"]
    assert status["targets"][0]["id"] == "telegram:42"

    saved = service.save_notifications(
        {
            "enabled": True,
            "time": "08:30",
            "schedule": "weekly",
            "weekday": 1,
            "target": "telegram:42",
            "includeSuggestions": True,
            "includeStale": True,
        }
    )
    assert bridge.jobs == [("08:30", "telegram:42", "weekly", 1)]
    assert saved["enabled"] is True
    assert saved["time"] == "08:30"
    assert saved["schedule"] == "weekly"
    assert saved["weekday"] == 1
    assert service.get_config()["notifications"]["target"] == "telegram:42"

    result = service.notifications_test()
    assert result == {"ok": True}
    assert bridge.sent and bridge.sent[0][0] == "telegram:42"
    assert "Backloggd" in bridge.sent[0][1]

    disabled = service.save_notifications({"enabled": False})
    assert disabled["enabled"] is False
    assert bridge.removed == 1


def test_notifications_validation_and_unavailable_bridge(tmp_path, monkeypatch):
    class BrokenBridge(FakeBridge):
        def sync_job(self, *args, **kwargs):
            raise error("notifications_unavailable", status=503)

    service = make_service(tmp_path, monkeypatch, bridge=BrokenBridge())
    with pytest.raises(PluginError) as exc:
        service.save_notifications({"time": "8:30"})
    assert exc.value.code == "validation_error"
    assert exc.value.params["field"] == "time"
    with pytest.raises(PluginError) as exc:
        service.save_notifications({"target": "bad target"})
    assert exc.value.params["field"] == "target"
    with pytest.raises(PluginError) as exc:
        service.save_notifications({"enabled": "yes"})
    assert exc.value.params["field"] == "enabled"
    with pytest.raises(PluginError) as exc:
        service.save_notifications({"enabled": True})
    assert exc.value.code == "notifications_unavailable"
    assert service.get_config()["notifications"]["enabled"] is False
