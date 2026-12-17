"""Hermes profile bridge: discovery, creation and local profile files.

Stdlib-only runtime module. Hermes host helpers (``hermes_yaml``, ``utils``,
``hermes_constants``, ``hermes_cli.main``) are imported lazily inside methods so
importing the plugin never requires a Hermes install.
"""

from __future__ import annotations

import importlib.util
import os
import shutil
import subprocess
import sys
from datetime import UTC, datetime
from pathlib import Path

from . import librarian, paths
from .errors import PluginError, error, short_reason

_AVATAR_EXTS = ("png", "jpg", "jpeg", "webp")


def _platform_default_home() -> Path:
    if sys.platform == "win32":
        local = os.environ.get("LOCALAPPDATA", "").strip()
        base = Path(local) if local else Path.home() / "AppData" / "Local"
        return base / "hermes"
    return Path.home() / ".hermes"


def _write_text_atomic(path: Path, text: str) -> None:
    """Write UTF-8 text via a temp file in the same directory and ``os.replace``."""
    import tempfile

    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp_name = tempfile.mkstemp(prefix=f".{path.name}.", suffix=".tmp", dir=str(path.parent))
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as handle:
            handle.write(text)
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(tmp_name, path)
    except Exception:
        try:
            os.unlink(tmp_name)
        except OSError:
            pass
        raise


def _write_bytes_atomic(path: Path, data: bytes) -> None:
    """Write bytes via a temp file in the same directory and ``os.replace``."""
    import tempfile

    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp_name = tempfile.mkstemp(prefix=f".{path.name}.", suffix=".tmp", dir=str(path.parent))
    try:
        with os.fdopen(fd, "wb") as handle:
            handle.write(data)
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(tmp_name, path)
    except Exception:
        try:
            os.unlink(tmp_name)
        except OSError:
            pass
        raise


def _read_text(path: Path) -> str:
    try:
        return Path(path).read_text(encoding="utf-8", errors="replace")
    except OSError:
        return ""


def _utc_timestamp() -> str:
    return datetime.now(UTC).strftime("%Y%m%dT%H%M%SZ")


def _merge_memory_entries(existing_text: str, entries: tuple[str, ...], limit: int) -> tuple[str, list[str]]:
    """Preserve existing memory entries and append missing librarian entries within *limit*."""
    raw = (existing_text or "").replace("\r\n", "\n")
    current = [entry.strip() for entry in raw.split(librarian.MEMORY_DELIMITER) if entry.strip()]
    result = list(current)
    warnings: list[str] = []
    for index, entry in enumerate(entries):
        if entry in result:
            continue
        candidate = [*result, entry]
        if len(librarian.MEMORY_DELIMITER.join(candidate)) <= limit:
            result = candidate
        else:
            warnings.append(f"memory entry {index + 1} skipped: memory limit {limit} exceeded")
    return librarian.MEMORY_DELIMITER.join(result), warnings


class _HermesYamlIO:
    """YAML seam backed by Hermes' own helpers (lazy imports)."""

    def ensure_available(self) -> None:
        try:
            import hermes_yaml  # noqa: F401
        except Exception as exc:
            raise error(
                "profiles_unavailable", status=503, reason=short_reason(exc) or type(exc).__name__
            ) from exc
        try:
            from utils import atomic_yaml_write  # noqa: F401
        except Exception as exc:
            raise error(
                "profiles_unavailable", status=503, reason=short_reason(exc) or type(exc).__name__
            ) from exc

    def load(self, path: Path) -> dict:
        try:
            import hermes_yaml
        except Exception as exc:
            raise error(
                "profiles_unavailable", status=503, reason=short_reason(exc) or type(exc).__name__
            ) from exc
        try:
            data = hermes_yaml.safe_load(Path(path).read_text(encoding="utf-8"))
        except Exception as exc:
            raise error(
                "profiles_unavailable", status=503, reason=short_reason(exc) or type(exc).__name__
            ) from exc
        return data if isinstance(data, dict) else {}

    def write(self, path: Path, data: dict) -> None:
        try:
            from utils import atomic_yaml_write
        except Exception as exc:
            raise error(
                "profiles_unavailable", status=503, reason=short_reason(exc) or type(exc).__name__
            ) from exc
        atomic_yaml_write(Path(path), data)


class HermesProfilesBridge:
    """Discover and create Hermes profiles and apply the librarian persona."""

    def __init__(
        self,
        hermes_home: Path | str | None = None,
        plugin_root: Path | str | None = None,
        cli_runner=None,
        yaml_io=None,
        data_dir: Path | str | None = None,
    ):
        self._hermes_home = Path(hermes_home) if hermes_home is not None else None
        self._plugin_root = (
            Path(plugin_root) if plugin_root is not None else Path(__file__).resolve().parents[2]
        )
        self._cli_runner = cli_runner
        self._yaml_io = yaml_io if yaml_io is not None else _HermesYamlIO()
        self._data_dir_path = Path(data_dir) if data_dir is not None else None

    # -- locations ----------------------------------------------------------

    def _active_home(self) -> Path:
        if self._hermes_home is not None:
            return self._hermes_home.expanduser()
        env = os.environ.get("HERMES_HOME", "").strip()
        if env:
            return Path(env).expanduser()
        try:
            from hermes_constants import get_hermes_home

            return Path(get_hermes_home())
        except Exception:  # noqa: BLE001 - optional host helper fallback
            return _platform_default_home()

    def root(self) -> Path:
        """Hermes root that holds ``profiles/`` (the default profile's home)."""
        home = self._active_home()
        try:
            from hermes_constants import get_default_hermes_root

            return Path(get_default_hermes_root(home=str(home)))
        except Exception:  # noqa: BLE001, S110 - optional host helper fallback
            pass
        if home.parent.name == "profiles":
            return home.parent.parent
        return home

    def current_profile(self) -> str:
        root = self.root().resolve(strict=False)
        home = self._active_home().resolve(strict=False)
        if home == root:
            return "default"
        if home.parent == (root / "profiles").resolve(strict=False) and librarian.is_valid_profile_id(
            home.name
        ):
            return home.name
        return "default"

    def profile_dir(self, profile_id: str) -> Path:
        if not librarian.is_valid_profile_id(profile_id):
            raise error("validation_error", status=400, field="profile")
        root = self.root()
        if profile_id == "default":
            return root
        profiles_root = root / "profiles"
        if profiles_root.is_symlink():
            raise error("validation_error", status=400, field="profile")
        candidate = profiles_root / profile_id
        try:
            profiles_resolved = profiles_root.resolve(strict=False)
            candidate_resolved = candidate.resolve(strict=False)
            candidate_resolved.relative_to(profiles_resolved)
        except (OSError, ValueError) as exc:
            raise error("validation_error", status=400, field="profile") from exc
        if candidate_resolved.parent != profiles_resolved:
            raise error("validation_error", status=400, field="profile")
        if candidate.is_symlink():
            raise error("validation_error", status=400, field="profile")
        return candidate

    def profile_exists(self, profile_id: str) -> bool:
        try:
            target = self.profile_dir(profile_id)
        except PluginError:
            return False
        return target.is_dir() and not target.is_symlink()

    # -- metadata and discovery ---------------------------------------------

    def _load_profile_meta(self, profile_dir: Path) -> dict:
        path = Path(profile_dir) / "profile.yaml"
        if not path.is_file():
            return {}
        try:
            data = self._yaml_io.load(path)
        except Exception:  # noqa: BLE001 - malformed metadata must not break listing
            return {}
        return data if isinstance(data, dict) else {}

    def _bot_title(self, meta: dict, profile_id: str) -> str:
        ui_meta = meta.get("ui_meta")
        if isinstance(ui_meta, dict):
            bots = ui_meta.get("hermes-bots")
            if isinstance(bots, dict):
                title = bots.get("title")
                if isinstance(title, str) and title.strip():
                    return title.strip()
        return profile_id

    def _persona_applied(self, profile_dir: Path) -> bool:
        soul = _read_text(Path(profile_dir) / "SOUL.md")
        if librarian.ROLE_MARKER not in soul:
            return False
        memory = _read_text(Path(profile_dir) / "memories" / "MEMORY.md")
        return any(entry in memory for entry in librarian.MEMORY_ENTRIES)

    def _plugin_installed(self, profile_dir: Path) -> bool:
        base = Path(profile_dir) / "plugins" / "hermes-backloggd"
        return any((base / name).is_file() for name in ("plugin.yaml", "plugin.yml", "plugin.json"))

    def _profile_item(self, profile_id: str, path: Path, *, is_default: bool, current: str) -> dict:
        meta = self._load_profile_meta(path)
        description = meta.get("description")
        return {
            "id": profile_id,
            "name": profile_id,
            "title": self._bot_title(meta, profile_id),
            "description": description.strip() if isinstance(description, str) else "",
            "isDefault": is_default,
            "isCurrent": profile_id == current,
            "hasAvatar": any((path / "assets" / f"avatar.{ext}").is_file() for ext in _AVATAR_EXTS),
            "personaApplied": self._persona_applied(path),
            "pluginInstalled": self._plugin_installed(path),
        }

    def list_profiles(self) -> list[dict]:
        root = self.root()
        current = self.current_profile()
        items: list[dict] = []
        if (root / "SOUL.md").is_file():
            items.append(self._profile_item("default", root, is_default=True, current=current))
        profiles_root = root / "profiles"
        if profiles_root.is_dir():
            try:
                children = sorted(profiles_root.iterdir(), key=lambda item: item.name)
            except OSError:
                children = []
            for child in children:
                if child.name.startswith(".") or child.is_symlink() or not child.is_dir():
                    continue
                if not librarian.is_valid_profile_id(child.name) or not (child / "SOUL.md").is_file():
                    continue
                items.append(self._profile_item(child.name, child, is_default=False, current=current))
        return items

    # -- persona, backup and data copy -------------------------------------

    def _data_dir(self) -> Path:
        return self._data_dir_path if self._data_dir_path is not None else paths.data_dir()

    def _target_memory_limit(self, profile_dir: Path) -> int:
        path = Path(profile_dir) / "config.yaml"
        if not path.is_file():
            return librarian.DEFAULT_MEMORY_LIMIT
        try:
            data = self._yaml_io.load(path)
        except PluginError:
            raise
        except Exception:  # noqa: BLE001 - unreadable target config falls back to default
            return librarian.DEFAULT_MEMORY_LIMIT
        if not isinstance(data, dict):
            return librarian.DEFAULT_MEMORY_LIMIT
        memory = data.get("memory")
        if isinstance(memory, dict):
            limit = memory.get("memory_char_limit")
            if isinstance(limit, int) and not isinstance(limit, bool) and limit > 0:
                return limit
        return librarian.DEFAULT_MEMORY_LIMIT

    def backup_profile(self, profile_id: str) -> Path | None:
        target = self.profile_dir(profile_id)
        if not target.is_dir():
            return None
        relatives: list[str] = []
        for rel in ("SOUL.md", "memories/MEMORY.md", "profile.yaml"):
            if (target / rel).is_file():
                relatives.append(rel)
        for ext in _AVATAR_EXTS:
            rel = f"assets/avatar.{ext}"
            if (target / rel).is_file():
                relatives.append(rel)
        if not relatives:
            return None
        profile_backups = self._data_dir() / "profile-backups" / profile_id
        base_name = _utc_timestamp()
        backup_dir = profile_backups / base_name
        suffix = 2
        while backup_dir.exists():
            backup_dir = profile_backups / f"{base_name}-{suffix}"
            suffix += 1
        for rel in relatives:
            _write_bytes_atomic(backup_dir / rel, (target / rel).read_bytes())
        if profile_backups.is_dir():
            dirs = sorted(
                (child for child in profile_backups.iterdir() if child.is_dir()), key=lambda p: p.name
            )
            while len(dirs) > librarian.MAX_BACKUP_DIRS:
                shutil.rmtree(dirs.pop(0), ignore_errors=True)
        return backup_dir

    def copy_data(self, profile_id: str, *, overwrite: bool = False) -> list[str]:
        target = self.profile_dir(profile_id)
        if not target.is_dir():
            raise error("hermes_profile_not_found", status=404, profile=profile_id)
        self._check_writable_subdir(target, "plugin-data", paths.PLUGIN_ID)
        source = self._data_dir()
        target_data = target / "plugin-data" / paths.PLUGIN_ID
        copied: list[str] = []
        for name in librarian.DATA_FILES:
            src = source / name
            if not src.is_file():
                continue
            dest = target_data / name
            if dest.exists() and not overwrite:
                continue
            _write_bytes_atomic(dest, src.read_bytes())
            copied.append(name)
        return copied

    def _check_writable_subdir(self, target: Path, *parts: str) -> None:
        base = target.resolve(strict=False)
        current = target
        for part in parts:
            current = current / part
            if current.is_symlink():
                raise error("validation_error", status=400, field="profile")
            try:
                current.resolve(strict=False).relative_to(base)
            except (OSError, ValueError) as exc:
                raise error("validation_error", status=400, field="profile") from exc

    def _ensure_yaml_available(self) -> None:
        ensure = getattr(self._yaml_io, "ensure_available", None)
        if callable(ensure):
            ensure()

    def apply_persona(
        self,
        profile_id: str,
        *,
        backup: bool = True,
        copy_missing_data: bool = False,
        replace_memory: bool = False,
    ) -> dict:
        target = self.profile_dir(profile_id)
        if not target.is_dir():
            raise error("hermes_profile_not_found", status=404, profile=profile_id)
        self._ensure_yaml_available()

        meta_path = target / "profile.yaml"
        existing_meta: dict = {}
        if meta_path.exists():
            try:
                loaded = self._yaml_io.load(meta_path)
            except PluginError:
                raise
            except Exception as exc:
                raise error(
                    "profiles_unavailable", status=503, reason=short_reason(exc) or type(exc).__name__
                ) from exc
            if not isinstance(loaded, dict):
                raise error("profiles_unavailable", status=503, reason="profile.yaml is not a mapping")
            existing_meta = dict(loaded)

        icon_path = self._plugin_root / librarian.PLUGIN_ICON_RELATIVE
        try:
            if not icon_path.is_file():
                raise error("profiles_unavailable", status=503, reason="plugin icon was not found")
            icon_bytes = icon_path.read_bytes()
        except PluginError:
            raise
        except OSError as exc:
            raise error(
                "profiles_unavailable", status=503, reason=short_reason(exc) or type(exc).__name__
            ) from exc
        if len(icon_bytes) > 2_000_000:
            raise error("profiles_unavailable", status=503, reason="plugin icon is larger than 2 MB")

        for part in ("memories", "assets"):
            self._check_writable_subdir(target, part)
        memory_limit = self._target_memory_limit(target)

        if backup:
            self.backup_profile(profile_id)

        files: list[str] = []
        _write_text_atomic(target / "SOUL.md", librarian.SOUL_TEXT)
        files.append("SOUL.md")

        memory_path = target / "memories" / "MEMORY.md"
        existing_memory = "" if replace_memory else (_read_text(memory_path) if memory_path.exists() else "")
        merged_memory, warnings = _merge_memory_entries(
            existing_memory, librarian.MEMORY_ENTRIES, memory_limit
        )
        if replace_memory or merged_memory != existing_memory or not memory_path.exists():
            _write_text_atomic(memory_path, merged_memory)
            files.append("memories/MEMORY.md")

        meta = dict(existing_meta)
        ui_meta = meta.get("ui_meta") if isinstance(meta.get("ui_meta"), dict) else {}
        ui_meta = dict(ui_meta)
        bots = ui_meta.get("hermes-bots") if isinstance(ui_meta.get("hermes-bots"), dict) else {}
        bots = dict(bots)
        bots["title"] = librarian.BOT_TITLE
        ui_meta["hermes-bots"] = bots
        meta["ui_meta"] = ui_meta
        meta["description"] = librarian.DESCRIPTION
        revisions = meta.get("_ui_meta_revisions")
        revisions = dict(revisions) if isinstance(revisions, dict) else {}
        previous = revisions.get("hermes-bots")
        previous = previous if isinstance(previous, int) and not isinstance(previous, bool) else 0
        revisions["hermes-bots"] = previous + 1
        meta["_ui_meta_revisions"] = revisions
        self._yaml_io.write(meta_path, meta)
        files.append("profile.yaml")

        assets_dir = target / "assets"
        assets_dir.mkdir(parents=True, exist_ok=True)
        for ext in _AVATAR_EXTS:
            avatar = assets_dir / f"avatar.{ext}"
            if avatar.exists() or avatar.is_symlink():
                avatar.unlink()
        _write_bytes_atomic(assets_dir / "avatar.png", icon_bytes)
        files.append("assets/avatar.png")

        if copy_missing_data:
            copied = self.copy_data(profile_id, overwrite=False)
            files.extend(f"plugin-data/{name}" for name in copied)
        return {"profile": profile_id, "files": files, "warnings": warnings}

    # -- CLI ----------------------------------------------------------------

    def run_cli(self, args: list[str], timeout: float = librarian.CLI_TIMEOUT_SECONDS):
        if self._cli_runner is not None:
            try:
                return self._cli_runner(args, timeout)
            except PluginError:
                raise
            except (subprocess.TimeoutExpired, OSError) as exc:
                raise error(
                    "profile_create_failed", status=502, reason=short_reason(exc) or type(exc).__name__
                ) from exc
        executable = shutil.which("hermes") or shutil.which("hermes.exe")
        if executable:
            command = [executable, *args]
        else:
            try:
                spec = importlib.util.find_spec("hermes_cli.main")
            except Exception:  # noqa: BLE001 - missing parent package means no CLI module
                spec = None
            if spec is None:
                raise error("profiles_unavailable", status=503, reason="Hermes CLI was not found")
            command = [sys.executable, "-m", "hermes_cli.main", *args]
        try:
            return subprocess.run(
                command,
                capture_output=True,
                text=True,
                timeout=timeout,
                check=False,
                encoding="utf-8",
                errors="replace",
            )
        except (subprocess.TimeoutExpired, OSError) as exc:
            raise error(
                "profile_create_failed", status=502, reason=short_reason(exc) or type(exc).__name__
            ) from exc

    def _cli_failure_reason(self, result) -> str:
        stderr = getattr(result, "stderr", "") or ""
        stdout = getattr(result, "stdout", "") or ""
        text = str(stderr).strip() or str(stdout).strip()
        if not text:
            return f"Hermes CLI exited with status {getattr(result, 'returncode', '?')}"
        return text if len(text) <= 200 else text[:199] + "…"

    def create_profile(self, profile_id: str) -> Path:
        if not librarian.is_valid_profile_id(profile_id, allow_default=False):
            raise error("validation_error", status=400, field="profile")
        target = self.profile_dir(profile_id)
        if target.exists():
            raise error("hermes_profile_exists", status=409, profile=profile_id)
        args = [
            "profile",
            "create",
            profile_id,
            "--clone-from",
            self.current_profile(),
            "--description",
            librarian.DESCRIPTION,
        ]
        result = self.run_cli(args, timeout=librarian.CLI_TIMEOUT_SECONDS)
        if getattr(result, "returncode", 1) != 0:
            raise error("profile_create_failed", status=502, reason=self._cli_failure_reason(result))
        if not target.is_dir():
            raise error(
                "profile_create_failed", status=502, reason="Hermes profile directory was not created"
            )
        return target


__all__ = ["HermesProfilesBridge"]
