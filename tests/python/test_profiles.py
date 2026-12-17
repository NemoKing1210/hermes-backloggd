import importlib.util
import json
import shutil
import subprocess
from pathlib import Path
from types import SimpleNamespace

import pytest

from backloggd_games import librarian
from backloggd_games.errors import PluginError
from backloggd_games.profiles import HermesProfilesBridge


class JsonYamlIO:
    """Test YAML seam: stores profile metadata as JSON."""

    def load(self, path):
        path = Path(path)
        if not path.exists():
            return {}
        return json.loads(path.read_text(encoding="utf-8"))

    def write(self, path, data):
        path = Path(path)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(data), encoding="utf-8")


def make_root(tmp_path, monkeypatch, *, active="default"):
    root = tmp_path / "hermes"
    (root / "profiles" / "other").mkdir(parents=True)
    (root / "SOUL.md").write_text("default soul", encoding="utf-8")
    (root / "profiles" / "other" / "SOUL.md").write_text("other soul", encoding="utf-8")
    home = root if active == "default" else root / "profiles" / active
    monkeypatch.setenv("HERMES_HOME", str(home))
    return root


def make_bridge(tmp_path, **kwargs):
    kwargs.setdefault("yaml_io", JsonYamlIO())
    kwargs.setdefault("data_dir", tmp_path / "plugin-data")
    return HermesProfilesBridge(**kwargs)


def test_root_resolves_from_profile_hermes_home(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch, active="other")
    bridge = make_bridge(tmp_path)
    assert bridge.root() == root
    assert bridge.current_profile() == "other"
    assert bridge.profile_dir("default") == root
    assert bridge.profile_dir("other") == root / "profiles" / "other"


def test_list_profiles_reports_flags(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch, active="other")
    other = root / "profiles" / "other"
    (other / "assets").mkdir()
    (other / "assets" / "avatar.png").write_bytes(b"png")
    (other / "plugins" / "hermes-backloggd").mkdir(parents=True)
    (other / "plugins" / "hermes-backloggd" / "plugin.yaml").write_text("name: x", encoding="utf-8")
    (other / "profile.yaml").write_text(
        json.dumps({"description": "Helper", "ui_meta": {"hermes-bots": {"title": "Other Bot"}}}),
        encoding="utf-8",
    )
    (other / "SOUL.md").write_text(f"prefix {librarian.ROLE_MARKER} suffix", encoding="utf-8")
    (other / "memories").mkdir()
    (other / "memories" / "MEMORY.md").write_text(librarian.MEMORY_ENTRIES[0], encoding="utf-8")

    bridge = make_bridge(tmp_path)
    items = bridge.list_profiles()
    assert [item["id"] for item in items] == ["default", "other"]
    default = items[0]
    assert default["isDefault"] is True and default["isCurrent"] is False
    assert default["title"] == "default" and default["hasAvatar"] is False
    assert default["personaApplied"] is False and default["pluginInstalled"] is False

    item = items[1]
    assert item["name"] == "other"
    assert item["title"] == "Other Bot"
    assert item["description"] == "Helper"
    assert item["isCurrent"] is True and item["isDefault"] is False
    assert item["hasAvatar"] is True
    assert item["personaApplied"] is True
    assert item["pluginInstalled"] is True


def test_list_profiles_tolerates_malformed_profile_yaml(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch)
    (root / "profiles" / "other" / "profile.yaml").write_text("{not json", encoding="utf-8")
    bridge = make_bridge(tmp_path)
    item = next(item for item in bridge.list_profiles() if item["id"] == "other")
    assert item["title"] == "other"
    assert item["description"] == ""


def test_create_profile_uses_clone_from(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch, active="other")
    calls = []

    def runner(args, timeout):
        calls.append((args, timeout))
        target = root / "profiles" / "backloggd"
        target.mkdir()
        (target / "SOUL.md").write_text("cloned", encoding="utf-8")
        return SimpleNamespace(returncode=0, stdout="", stderr="")

    bridge = make_bridge(tmp_path, cli_runner=runner)
    path = bridge.create_profile("backloggd")
    assert path == root / "profiles" / "backloggd"
    assert calls == [
        (
            [
                "profile",
                "create",
                "backloggd",
                "--clone-from",
                "other",
                "--description",
                librarian.DESCRIPTION,
            ],
            librarian.CLI_TIMEOUT_SECONDS,
        )
    ]


def test_create_profile_reports_missing_cli(tmp_path, monkeypatch):
    make_root(tmp_path, monkeypatch)
    monkeypatch.setattr(shutil, "which", lambda name: None)
    monkeypatch.setattr(importlib.util, "find_spec", lambda name: None)
    bridge = make_bridge(tmp_path)
    with pytest.raises(PluginError) as exc:
        bridge.create_profile("backloggd")
    assert exc.value.code == "profiles_unavailable" and exc.value.status == 503


def test_create_profile_conflict_and_failures(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch)
    (root / "profiles" / "backloggd").mkdir()
    bridge = make_bridge(tmp_path, cli_runner=lambda args, timeout: SimpleNamespace(returncode=0))
    with pytest.raises(PluginError) as conflict:
        bridge.create_profile("backloggd")
    assert conflict.value.code == "hermes_profile_exists" and conflict.value.status == 409
    assert conflict.value.params == {"profile": "backloggd"}

    shutil.rmtree(root / "profiles" / "backloggd")
    failing = make_bridge(
        tmp_path,
        cli_runner=lambda args, timeout: SimpleNamespace(
            returncode=1, stdout="", stderr="boom " + "x" * 400
        ),
    )
    with pytest.raises(PluginError) as failed:
        failing.create_profile("backloggd")
    assert failed.value.code == "profile_create_failed" and failed.value.status == 502
    reason = failed.value.params["reason"]
    assert "boom" in reason and len(reason) <= 200

    def timeout_runner(args, timeout):
        raise subprocess.TimeoutExpired(cmd="hermes", timeout=timeout)

    with pytest.raises(PluginError) as timed_out:
        make_bridge(tmp_path, cli_runner=timeout_runner).create_profile("backloggd")
    assert timed_out.value.code == "profile_create_failed" and timed_out.value.status == 502

    with pytest.raises(PluginError) as no_dir:
        make_bridge(tmp_path, cli_runner=lambda args, timeout: SimpleNamespace(returncode=0)).create_profile(
            "backloggd"
        )
    assert no_dir.value.code == "profile_create_failed"


def test_invalid_and_traversal_ids_are_rejected(tmp_path, monkeypatch):
    make_root(tmp_path, monkeypatch)
    bridge = make_bridge(tmp_path)
    for bad in ["../x", "a/b", "Backloggd", "hermes", "profile", ""]:
        with pytest.raises(PluginError) as exc:
            bridge.profile_dir(bad)
        assert exc.value.code == "validation_error"
        assert exc.value.params == {"field": "profile"}
    with pytest.raises(PluginError):
        bridge.create_profile("default")
    with pytest.raises(PluginError):
        bridge.create_profile("hermes")
    assert bridge.profile_exists("../x") is False
    assert bridge.profile_exists("default") is True


def test_symlinked_profile_dir_is_rejected(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch)
    link = root / "profiles" / "evil"
    link.mkdir()
    real_is_symlink = Path.is_symlink

    def fake_is_symlink(self):
        return True if self == link else real_is_symlink(self)

    monkeypatch.setattr(Path, "is_symlink", fake_is_symlink)
    bridge = make_bridge(tmp_path)
    with pytest.raises(PluginError) as exc:
        bridge.profile_dir("evil")
    assert exc.value.code == "validation_error"
