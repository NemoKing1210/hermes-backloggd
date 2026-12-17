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
from pathlib import Path

from . import librarian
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


def _read_text(path: Path) -> str:
    try:
        return Path(path).read_text(encoding="utf-8", errors="replace")
    except OSError:
        return ""


class _HermesYamlIO:
    """YAML seam backed by Hermes' own helpers (lazy imports)."""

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
        self._data_dir = Path(data_dir) if data_dir is not None else None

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
        except Exception:
            return _platform_default_home()

    def root(self) -> Path:
        """Hermes root that holds ``profiles/`` (the default profile's home)."""
        home = self._active_home()
        try:
            from hermes_constants import get_default_hermes_root

            return Path(get_default_hermes_root(home=str(home)))
        except Exception:
            pass
        if home.parent.name == "profiles":
            return home.parent.parent
        return home

    def current_profile(self) -> str:
        root = self.root().resolve(strict=False)
        home = self._active_home().resolve(strict=False)
        if home == root:
            return "default"
        if home.parent == (root / "profiles").resolve(strict=False) and librarian.is_valid_profile_id(home.name):
            return home.name
        return "default"

    def profile_dir(self, profile_id: str) -> Path:
        if not librarian.is_valid_profile_id(profile_id):
            raise error("validation_error", status=400, field="profile")
        root = self.root()
        if profile_id == "default":
            return root
        profiles_root = root / "profiles"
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
        except Exception:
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
            except Exception:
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
