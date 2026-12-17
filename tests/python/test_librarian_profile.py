import pathlib
import sys

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from backloggd_games import librarian
from backloggd_games.errors import PluginError, error
from backloggd_games.service import Service

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "dashboard"))
import plugin_api


def make_service(tmp_path, monkeypatch, bridge):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    return Service(data_dir=tmp_path / "data", profile_bridge=bridge)


class FakeProfilesBridge:
    def __init__(self):
        self.profiles = [
            {
                "id": "default",
                "name": "default",
                "title": "default",
                "description": "",
                "isDefault": True,
                "isCurrent": True,
                "hasAvatar": False,
                "personaApplied": False,
                "pluginInstalled": True,
            },
            {
                "id": "other",
                "name": "other",
                "title": "Other",
                "description": "Notes",
                "isDefault": False,
                "isCurrent": False,
                "hasAvatar": False,
                "personaApplied": False,
                "pluginInstalled": False,
            },
            {
                "id": "librarian",
                "name": "librarian",
                "title": "Librarian",
                "description": "",
                "isDefault": False,
                "isCurrent": False,
                "hasAvatar": True,
                "personaApplied": True,
                "pluginInstalled": True,
            },
        ]
        self.calls = []
        self.available = True
        self.fail_apply = False
        self.fail_create = False

    def current_profile(self):
        return "default"

    def list_profiles(self):
        if not self.available:
            raise error("profiles_unavailable", status=503)
        return [dict(item) for item in self.profiles]

    def profile_exists(self, name):
        return any(item["id"] == name for item in self.profiles)

    def apply_persona(self, profile_id, *, backup=True, copy_missing_data=False, replace_memory=False):
        self.calls.append(("apply", profile_id, backup, copy_missing_data, replace_memory))
        if self.fail_apply:
            raise error("profile_create_failed", status=502, reason="apply failed")
        return {"profile": profile_id, "files": ["SOUL.md", "profile.yaml"], "warnings": []}

    def create_profile(self, profile_id):
        self.calls.append(("create", profile_id))
        if self.fail_create:
            raise error("hermes_profile_exists", status=409, profile=profile_id)
        item = {
            "id": profile_id,
            "name": profile_id,
            "title": "Backloggd",
            "description": "",
            "isDefault": False,
            "isCurrent": False,
            "hasAvatar": False,
            "personaApplied": False,
            "pluginInstalled": True,
        }
        self.profiles.append(item)
        return pathlib.Path(profile_id)

    def copy_data(self, profile_id, *, overwrite=False):
        self.calls.append(("copy", profile_id, overwrite))
        return ["library.json"]


def test_link_profile_with_apply_stores_binding_only_after_apply(tmp_path, monkeypatch):
    bridge = FakeProfilesBridge()
    service = make_service(tmp_path, monkeypatch, bridge)
    bridge.fail_apply = True
    with pytest.raises(PluginError) as exc:
        service.link_profile("librarian", apply=True)
    assert exc.value.code == "profile_create_failed"
    assert service.get_config()["librarian"]["profile"] == ""

    bridge.fail_apply = False
    bridge.calls.clear()
    result = service.link_profile("librarian", apply=True)
    assert bridge.calls == [("apply", "librarian", True, True, False)]
    assert result["linked"] == "librarian"
    assert result["result"] == {
        "linked": "librarian",
        "applied": {"profile": "librarian", "files": ["SOUL.md", "profile.yaml"], "warnings": []},
    }
    assert result["available"] is True and result["error"] is None
    assert result["target"] == "backloggd" and result["current"] == "default"
    linked = next(item for item in result["profiles"] if item["id"] == "librarian")
    assert linked["isLinked"] is True
    others = [item for item in result["profiles"] if item["id"] != "librarian"]
    assert all(item["isLinked"] is False for item in others)
    assert service.get_config()["librarian"]["profile"] == "librarian"

    bridge.calls.clear()
    no_apply = service.link_profile("other", apply=False)
    assert bridge.calls == []
    assert no_apply["result"] == {"linked": "other", "applied": None}
    assert service.get_config()["librarian"]["profile"] == "other"


def test_link_profile_missing_and_invalid(tmp_path, monkeypatch):
    bridge = FakeProfilesBridge()
    service = make_service(tmp_path, monkeypatch, bridge)
    with pytest.raises(PluginError) as missing:
        service.link_profile("nope")
    assert missing.value.code == "hermes_profile_not_found" and missing.value.status == 404
    assert missing.value.params == {"profile": "nope"}
    for bad in ("../x", "hermes", "", 3):
        with pytest.raises(PluginError) as invalid:
            service.link_profile(bad)
        assert invalid.value.code == "validation_error"
        assert invalid.value.params == {"field": "profile"}
    with pytest.raises(PluginError) as bad_apply:
        service.link_profile("other", apply="yes")
    assert bad_apply.value.code == "bad_request"


def test_create_librarian_sequence_and_no_binding_on_late_failure(tmp_path, monkeypatch):
    bridge = FakeProfilesBridge()
    service = make_service(tmp_path, monkeypatch, bridge)
    result = service.create_librarian()
    assert bridge.calls == [
        ("create", "backloggd"),
        ("apply", "backloggd", False, False, True),
        ("copy", "backloggd", False),
    ]
    assert result["result"]["created"] == "backloggd"
    assert result["result"]["applied"]["profile"] == "backloggd"
    assert "plugin-data/library.json" in result["result"]["applied"]["files"]
    assert service.get_config()["librarian"]["profile"] == "backloggd"
    assert result["linked"] == "backloggd"

    conflict_bridge = FakeProfilesBridge()
    conflict_bridge.fail_create = True
    conflict_service = make_service(tmp_path / "c", monkeypatch, conflict_bridge)
    with pytest.raises(PluginError) as conflict:
        conflict_service.create_librarian()
    assert conflict.value.code == "hermes_profile_exists"
    assert conflict_bridge.calls == [("create", "backloggd")]
    assert conflict_service.get_config()["librarian"]["profile"] == ""

    late_bridge = FakeProfilesBridge()
    late_bridge.fail_apply = True
    late_service = make_service(tmp_path / "late", monkeypatch, late_bridge)
    with pytest.raises(PluginError):
        late_service.create_librarian()
    assert late_bridge.calls == [("create", "backloggd"), ("apply", "backloggd", False, False, True)]
    assert late_bridge.profile_exists("backloggd") is True
    assert late_service.get_config()["librarian"]["profile"] == ""


def test_apply_librarian_and_unlink(tmp_path, monkeypatch):
    bridge = FakeProfilesBridge()
    service = make_service(tmp_path, monkeypatch, bridge)
    applied = service.apply_librarian("other")
    assert applied == {"result": {"profile": "other", "files": ["SOUL.md", "profile.yaml"], "warnings": []}}
    assert bridge.calls == [("apply", "other", True, True, False)]
    assert service.get_config()["librarian"]["profile"] == ""

    with pytest.raises(PluginError) as missing:
        service.apply_librarian("missing")
    assert missing.value.code == "hermes_profile_not_found" and missing.value.status == 404
    with pytest.raises(PluginError) as invalid:
        service.apply_librarian("../x")
    assert invalid.value.code == "validation_error"

    service.link_profile("other")
    assert service.get_config()["librarian"]["profile"] == "other"
    status = service.unlink_profile()
    assert service.get_config()["librarian"]["profile"] == ""
    assert status["linked"] == ""
    assert all(item["isLinked"] is False for item in status["profiles"])


def test_profiles_status_when_bridge_unavailable(tmp_path, monkeypatch):
    bridge = FakeProfilesBridge()
    service = make_service(tmp_path, monkeypatch, bridge)
    service.update_config({"librarian": {"profile": "backloggd"}})
    bridge.available = False
    status = service.profiles_status()
    assert status["available"] is False
    assert status["error"]["code"] == "profiles_unavailable"
    assert status["error"]["detail"]
    assert status["linked"] == "backloggd"
    assert status["current"] == ""
    assert status["target"] == librarian.PROFILE_ID
    assert status["profiles"] == []


def route_client(monkeypatch, service):
    monkeypatch.setattr(plugin_api, "get_service", lambda: service)
    app = FastAPI()
    app.include_router(plugin_api.router, prefix="/api/plugins/hermes-backloggd")
    return TestClient(app)


def test_profile_routes(monkeypatch):
    seen = {}

    class S:
        def profiles_status(self):
            return {"available": True, "linked": ""}

        def create_librarian(self):
            return {"available": True, "linked": "backloggd", "result": {"created": "backloggd"}}

        def link_profile(self, name, apply=False):
            seen["link"] = (name, apply)
            return {"available": True, "linked": name, "result": {"linked": name, "applied": None}}

        def apply_librarian(self, name):
            seen["apply"] = name
            return {"result": {"profile": name, "files": [], "warnings": []}}

        def unlink_profile(self):
            return {"available": True, "linked": ""}

    c = route_client(monkeypatch, S())
    base = "/api/plugins/hermes-backloggd"
    assert c.get(f"{base}/profiles").json() == {"available": True, "linked": ""}
    assert c.post(f"{base}/profiles/create", json={}).json()["result"]["created"] == "backloggd"
    r = c.put(f"{base}/profiles/link", json={"name": "other", "apply": True})
    assert r.status_code == 200 and seen["link"] == ("other", True)
    r = c.post(f"{base}/profiles/apply", json={"name": "other"})
    assert r.status_code == 200 and seen["apply"] == "other"
    assert r.json()["result"]["profile"] == "other"
    assert c.delete(f"{base}/profiles/link").json()["linked"] == ""


def test_profile_route_body_validation(monkeypatch):
    class S:
        pass

    c = route_client(monkeypatch, S())
    base = "/api/plugins/hermes-backloggd"
    for body in ({}, {"name": 1}, {"name": "../x"}):
        r = c.put(f"{base}/profiles/link", json=body)
        assert r.status_code == 400
        assert r.json()["code"] == "validation_error"
        assert r.json()["params"] == {"field": "profile"}
    r = c.put(f"{base}/profiles/link", json={"name": "other", "apply": "yes"})
    assert r.status_code == 400 and r.json()["code"] == "bad_request"
    for body in ({}, {"name": 1}):
        r = c.post(f"{base}/profiles/apply", json=body)
        assert r.status_code == 400 and r.json()["code"] == "validation_error"
