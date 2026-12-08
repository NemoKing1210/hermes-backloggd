import json
import pathlib

import yaml

ROOT = pathlib.Path(__file__).resolve().parents[2]


def test_plugin_manifest_fields():
    m = yaml.safe_load((ROOT / "plugin.yaml").read_text(encoding="utf-8"))
    assert m["name"] == "hermes-backloggd"
    assert m["manifest_version"] == 2
    assert m["api_version"] == 1
    assert m["license"] == "MIT"
    assert m["homepage"] == "https://github.com/NemoKing1210/hermes-backloggd"
    assert "games" in m["provides_commands"]


def test_dashboard_manifest_matches_id():
    m = json.loads((ROOT / "dashboard/manifest.json").read_text(encoding="utf-8"))
    assert m == {"name": "hermes-backloggd", "api": "plugin_api.py"}
