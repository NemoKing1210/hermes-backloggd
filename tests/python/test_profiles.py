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


def test_apply_persona_new_profile_writes_all_files(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch)
    target = root / "profiles" / "backloggd"
    target.mkdir()
    (target / "SOUL.md").write_text("cloned soul", encoding="utf-8")
    bridge = make_bridge(tmp_path)
    result = bridge.apply_persona("backloggd", backup=False)
    assert result["profile"] == "backloggd"
    assert set(result["files"]) == {
        "SOUL.md",
        "memories/MEMORY.md",
        "profile.yaml",
        "assets/avatar.png",
    }
    assert result["warnings"] == []
    assert (target / "SOUL.md").read_text(encoding="utf-8") == librarian.SOUL_TEXT
    assert librarian.ROLE_MARKER in (target / "SOUL.md").read_text(encoding="utf-8")
    memory = (target / "memories" / "MEMORY.md").read_text(encoding="utf-8")
    assert memory == librarian.MEMORY_DELIMITER.join(librarian.MEMORY_ENTRIES)
    meta = JsonYamlIO().load(target / "profile.yaml")
    assert meta["description"] == librarian.DESCRIPTION
    assert meta["ui_meta"]["hermes-bots"]["title"] == "Backloggd"
    assert meta["_ui_meta_revisions"]["hermes-bots"] == 1
    icon = (Path(__file__).resolve().parents[2] / "desktop" / "assets" / "plugin-icon.png").read_bytes()
    assert (target / "assets" / "avatar.png").read_bytes() == icon
    backups = tmp_path / "plugin-data" / "profile-backups"
    assert not backups.exists()


def test_apply_persona_existing_creates_backup_and_merges_memory(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch)
    target = root / "profiles" / "other"
    (target / "SOUL.md").write_text("old soul", encoding="utf-8")
    (target / "memories").mkdir()
    (target / "memories" / "MEMORY.md").write_text("old memory entry", encoding="utf-8")
    (target / "profile.yaml").write_text(
        json.dumps(
            {
                "description": "Old description",
                "custom": "keep me",
                "ui_meta": {"hermes-bots": {"title": "Old"}},
                "_ui_meta_revisions": {"hermes-bots": 4},
            }
        ),
        encoding="utf-8",
    )
    (target / "assets").mkdir()
    (target / "assets" / "avatar.jpg").write_bytes(b"old-jpg")
    target_data = target / "plugin-data" / "hermes-backloggd"
    target_data.mkdir(parents=True)
    (target_data / "config.json").write_text('{"target": 1}', encoding="utf-8")

    source = tmp_path / "plugin-data"
    source.mkdir()
    (source / "config.json").write_text('{"source": 1}', encoding="utf-8")
    (source / "library.json").write_text('{"library": 1}', encoding="utf-8")
    (source / "meta_cache.json").write_text('{"cache": 1}', encoding="utf-8")

    bridge = make_bridge(tmp_path)
    result = bridge.apply_persona("other", backup=True, copy_missing_data=True)

    assert (target / "SOUL.md").read_text(encoding="utf-8") == librarian.SOUL_TEXT
    memory = (target / "memories" / "MEMORY.md").read_text(encoding="utf-8")
    assert "old memory entry" in memory
    assert librarian.MEMORY_ENTRIES[0] in memory
    meta = JsonYamlIO().load(target / "profile.yaml")
    assert meta["custom"] == "keep me"
    assert meta["description"] == librarian.DESCRIPTION
    assert meta["ui_meta"]["hermes-bots"]["title"] == "Backloggd"
    assert meta["_ui_meta_revisions"]["hermes-bots"] == 5
    assert sorted(p.name for p in (target / "assets").iterdir()) == ["avatar.png"]
    assert (target_data / "config.json").read_text(encoding="utf-8") == '{"target": 1}'
    assert (target_data / "library.json").read_text(encoding="utf-8") == '{"library": 1}'
    assert not (target_data / "meta_cache.json").exists()
    assert "plugin-data/library.json" in result["files"]
    assert "plugin-data/config.json" not in result["files"]

    backup_root = tmp_path / "plugin-data" / "profile-backups" / "other"
    backups = sorted(backup_root.iterdir())
    assert len(backups) == 1
    backup = backups[0]
    assert (backup / "SOUL.md").read_text(encoding="utf-8") == "old soul"
    assert (backup / "memories" / "MEMORY.md").read_text(encoding="utf-8") == "old memory entry"
    assert (backup / "assets" / "avatar.jpg").read_bytes() == b"old-jpg"
    assert (backup / "profile.yaml").exists()

    second = bridge.apply_persona("other", backup=False)
    assert (target / "memories" / "MEMORY.md").read_text(encoding="utf-8") == memory
    assert second["warnings"] == []


def test_memory_merge_respects_budget_and_free_text(tmp_path, monkeypatch):
    from backloggd_games import profiles as profiles_module

    existing = "free-form note without delimiters"
    merged, warnings = profiles_module._merge_memory_entries(
        existing, ("entry a", "entry b"), len(existing) + 5
    )
    assert existing in merged
    assert len(warnings) == 2 and all("skipped" in warning for warning in warnings)

    merged, warnings = profiles_module._merge_memory_entries(existing, ("entry a", "entry b"), 500)
    assert warnings == []
    assert merged == f"{existing}\n§\nentry a\n§\nentry b"
    again, warnings = profiles_module._merge_memory_entries(merged, ("entry a", "entry b"), 500)
    assert again == merged and warnings == []

    root = make_root(tmp_path, monkeypatch)
    target = root / "profiles" / "other"
    yaml_io = JsonYamlIO()
    yaml_io.write(target / "config.yaml", {"memory": {"memory_char_limit": 500}})
    bridge = make_bridge(tmp_path, yaml_io=yaml_io)
    assert bridge._target_memory_limit(target) == 500
    assert bridge._target_memory_limit(root / "profiles" / "backloggd") == librarian.DEFAULT_MEMORY_LIMIT
    (target / "config.yaml").write_text("{bad", encoding="utf-8")
    assert bridge._target_memory_limit(target) == librarian.DEFAULT_MEMORY_LIMIT


def test_backup_retention_keeps_newest_three(tmp_path, monkeypatch):
    from backloggd_games import profiles as profiles_module

    root = make_root(tmp_path, monkeypatch)
    (root / "profiles" / "other" / "SOUL.md").write_text("soul", encoding="utf-8")
    stamps = iter(["20260101T000000Z", "20260102T000000Z", "20260103T000000Z", "20260104T000000Z"])
    monkeypatch.setattr(profiles_module, "_utc_timestamp", lambda: next(stamps))
    bridge = make_bridge(tmp_path)
    for _ in range(4):
        bridge.backup_profile("other")
    backup_root = tmp_path / "plugin-data" / "profile-backups" / "other"
    assert sorted(p.name for p in backup_root.iterdir()) == [
        "20260102T000000Z",
        "20260103T000000Z",
        "20260104T000000Z",
    ]


def test_copy_data_only_allowlist_and_never_overwrites(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch)
    target_data = root / "profiles" / "other" / "plugin-data" / "hermes-backloggd"
    target_data.mkdir(parents=True)
    (target_data / "config.json").write_text('{"target": true}', encoding="utf-8")
    source = tmp_path / "plugin-data"
    source.mkdir()
    for name in ("config.json", "library.json", "overlay.json", "history.json", "meta_cache.json"):
        (source / name).write_text(json.dumps({"name": name}), encoding="utf-8")
    (source / "cookies.txt").write_text("cookie", encoding="utf-8")
    bridge = make_bridge(tmp_path)
    copied = bridge.copy_data("other", overwrite=False)
    assert copied == ["library.json", "overlay.json", "history.json"]
    assert (target_data / "config.json").read_text(encoding="utf-8") == '{"target": true}'
    assert not (target_data / "meta_cache.json").exists()
    assert not (target_data / "cookies.txt").exists()
    (source / "config.json").write_text('{"name": "new"}', encoding="utf-8")
    copied = bridge.copy_data("other", overwrite=True)
    assert "config.json" in copied
    assert json.loads((target_data / "config.json").read_text(encoding="utf-8")) == {"name": "new"}


def test_apply_failure_after_backup_preserves_backup(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch)
    target = root / "profiles" / "other"
    (target / "SOUL.md").write_text("old soul", encoding="utf-8")
    (target / "assets").write_text("not a directory", encoding="utf-8")
    bridge = make_bridge(tmp_path)
    with pytest.raises((OSError, PluginError)):
        bridge.apply_persona("other", backup=True)
    backup_root = tmp_path / "plugin-data" / "profile-backups" / "other"
    backups = sorted(backup_root.iterdir())
    assert len(backups) == 1
    assert (backups[0] / "SOUL.md").read_text(encoding="utf-8") == "old soul"


def test_apply_rejects_malformed_profile_yaml_before_changes(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch)
    target = root / "profiles" / "other"
    (target / "SOUL.md").write_text("old soul", encoding="utf-8")
    (target / "profile.yaml").write_text("{bad json", encoding="utf-8")
    bridge = make_bridge(tmp_path)
    with pytest.raises(PluginError) as exc:
        bridge.apply_persona("other", backup=True)
    assert exc.value.code == "profiles_unavailable" and exc.value.status == 503
    assert (target / "SOUL.md").read_text(encoding="utf-8") == "old soul"
    assert not (tmp_path / "plugin-data" / "profile-backups").exists()


def test_apply_missing_plugin_icon_fails_before_writes(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch)
    target = root / "profiles" / "other"
    (target / "SOUL.md").write_text("old soul", encoding="utf-8")
    bridge = make_bridge(tmp_path, plugin_root=tmp_path / "empty-plugin")
    with pytest.raises(PluginError):
        bridge.apply_persona("other", backup=True)
    assert (target / "SOUL.md").read_text(encoding="utf-8") == "old soul"
    assert not (tmp_path / "plugin-data" / "profile-backups").exists()


def test_apply_rejects_symlinked_assets_dir(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch)
    target = root / "profiles" / "other"
    (target / "SOUL.md").write_text("old soul", encoding="utf-8")
    assets = target / "assets"
    assets.mkdir()
    real_is_symlink = Path.is_symlink

    def fake_is_symlink(self):
        return True if self == assets else real_is_symlink(self)

    monkeypatch.setattr(Path, "is_symlink", fake_is_symlink)
    bridge = make_bridge(tmp_path)
    with pytest.raises(PluginError) as exc:
        bridge.apply_persona("other", backup=True)
    assert exc.value.code == "validation_error"
    assert (target / "SOUL.md").read_text(encoding="utf-8") == "old soul"


def test_apply_preflights_yaml_helpers_before_writes(tmp_path, monkeypatch):
    import sys

    from backloggd_games import profiles as profiles_module

    root = make_root(tmp_path, monkeypatch)
    target = root / "profiles" / "other"
    (target / "SOUL.md").write_text("old soul", encoding="utf-8")
    (target / "memories").mkdir()
    (target / "memories" / "MEMORY.md").write_text("old memory", encoding="utf-8")
    monkeypatch.setitem(sys.modules, "hermes_yaml", None)
    bridge = HermesProfilesBridge(
        yaml_io=profiles_module._HermesYamlIO(), data_dir=tmp_path / "plugin-data"
    )
    with pytest.raises(PluginError) as exc:
        bridge.apply_persona("other", backup=True)
    assert exc.value.code == "profiles_unavailable" and exc.value.status == 503
    assert (target / "SOUL.md").read_text(encoding="utf-8") == "old soul"
    assert (target / "memories" / "MEMORY.md").read_text(encoding="utf-8") == "old memory"
    assert not (tmp_path / "plugin-data" / "profile-backups").exists()


def test_new_profile_replaces_cloned_memory_with_librarian_entries(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch)
    target = root / "profiles" / "backloggd"
    (target / "memories").mkdir(parents=True)
    (target / "SOUL.md").write_text("cloned soul", encoding="utf-8")
    (target / "memories" / "MEMORY.md").write_text("x" * 2300, encoding="utf-8")
    bridge = make_bridge(tmp_path)
    result = bridge.apply_persona("backloggd", backup=False, replace_memory=True)
    assert result["warnings"] == []
    memory = (target / "memories" / "MEMORY.md").read_text(encoding="utf-8")
    assert memory == librarian.MEMORY_DELIMITER.join(librarian.MEMORY_ENTRIES)
    item = next(item for item in bridge.list_profiles() if item["id"] == "backloggd")
    assert item["personaApplied"] is True


def test_copy_data_rejects_symlinked_plugin_data(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch)
    target = root / "profiles" / "other"
    plugin_data = target / "plugin-data"
    plugin_data.mkdir()
    source = tmp_path / "plugin-data"
    source.mkdir()
    (source / "library.json").write_text("{}", encoding="utf-8")
    real_is_symlink = Path.is_symlink

    def fake_is_symlink(self):
        return True if self == plugin_data else real_is_symlink(self)

    monkeypatch.setattr(Path, "is_symlink", fake_is_symlink)
    bridge = make_bridge(tmp_path)
    with pytest.raises(PluginError) as exc:
        bridge.copy_data("other")
    assert exc.value.code == "validation_error"
    assert not (plugin_data / "hermes-backloggd" / "library.json").exists()


def test_symlinked_profiles_root_is_rejected(tmp_path, monkeypatch):
    root = make_root(tmp_path, monkeypatch)
    profiles_root = root / "profiles"
    real_is_symlink = Path.is_symlink

    def fake_is_symlink(self):
        return True if self == profiles_root else real_is_symlink(self)

    monkeypatch.setattr(Path, "is_symlink", fake_is_symlink)
    bridge = make_bridge(tmp_path)
    with pytest.raises(PluginError) as exc:
        bridge.profile_dir("other")
    assert exc.value.code == "validation_error"
