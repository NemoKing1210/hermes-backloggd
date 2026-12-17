import json
import pathlib
import tomllib

import yaml

from backloggd_games.service import VERSION as SERVICE_VERSION

ROOT = pathlib.Path(__file__).resolve().parents[2]


def test_plugin_manifest_fields():
    m = yaml.safe_load((ROOT / "plugin.yaml").read_text(encoding="utf-8"))
    assert m["name"] == "hermes-backloggd"
    assert m["manifest_version"] == 2
    assert m["api_version"] == 1
    assert m["license"] == "MIT"
    assert m["homepage"] == "https://github.com/NemoKing1210/hermes-backloggd"
    assert "games" in m["provides_commands"]
    assert m["provides_tools"] == [
        "backloggd_status",
        "backloggd_list",
        "backloggd_game",
        "backloggd_stats",
        "backloggd_suggest",
        "backloggd_top",
        "backloggd_sync",
        "backloggd_setup",
        "backloggd_lang",
        "backloggd_log",
        "backloggd_pending",
    ]


def test_dashboard_manifest_matches_id():
    m = json.loads((ROOT / "dashboard/manifest.json").read_text(encoding="utf-8"))
    assert m == {"name": "hermes-backloggd", "api": "plugin_api.py"}


def test_version_matches_every_source():
    manifest = yaml.safe_load((ROOT / "plugin.yaml").read_text(encoding="utf-8"))
    pyproject = tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))
    package = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
    lock = json.loads((ROOT / "package-lock.json").read_text(encoding="utf-8"))
    assert manifest["version"] == "1.5.0"
    assert lock["version"] == manifest["version"]
    assert lock["packages"][""]["version"] == manifest["version"]
    assert manifest["version"] == pyproject["project"]["version"]
    assert manifest["version"] == package["version"]
    assert manifest["version"] == SERVICE_VERSION
