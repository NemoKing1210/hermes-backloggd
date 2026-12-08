"""Filesystem locations for the plugin's durable state."""

from __future__ import annotations

import os
from pathlib import Path

PLUGIN_ID = "hermes-backloggd"


def _hermes_home() -> Path:
    env = os.environ.get("HERMES_HOME", "").strip()
    if env:
        return Path(env)
    try:
        from hermes_constants import get_hermes_home

        return Path(get_hermes_home())
    except ImportError:
        return Path.home() / ".hermes"


def hermes_home() -> Path:
    """The Hermes home directory (public wrapper for diagnostics)."""
    return _hermes_home()


def data_dir() -> Path:
    """Directory that survives plugin updates and follows the active profile."""
    env = os.environ.get("HERMES_HOME", "").strip()
    if env:
        root = Path(env) / "plugin-data" / PLUGIN_ID
    else:
        try:
            from plugins.plugin_storage import plugin_data_dir

            return plugin_data_dir(PLUGIN_ID)
        except (ImportError, ValueError, OSError):
            root = _hermes_home() / "plugin-data" / PLUGIN_ID
    root.mkdir(parents=True, exist_ok=True)
    return root


def legacy_dir() -> Path:
    """Where the pre-rewrite bot kept its cache (read-only, never created)."""
    return _hermes_home() / "workspace" / "backloggd"


def config_path() -> Path:
    return data_dir() / "config.json"


def library_path() -> Path:
    return data_dir() / "library.json"


def state_path() -> Path:
    return data_dir() / "state.json"


def meta_cache_path() -> Path:
    return data_dir() / "meta_cache.json"


def steam_cache_path() -> Path:
    return data_dir() / "steam_cache.json"


def hltb_cache_path() -> Path:
    return data_dir() / "hltb_cache.json"


def cookie_path() -> Path:
    return data_dir() / "cookies.txt"
