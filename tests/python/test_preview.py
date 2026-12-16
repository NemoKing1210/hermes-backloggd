import importlib.util
import pathlib
import time

import pytest

from backloggd_games.errors import PluginError

ROOT = pathlib.Path(__file__).resolve().parents[2]
PREVIEW_API = ROOT / "preview" / "api.py"


def load_preview():
    spec = importlib.util.spec_from_file_location("preview_api", PREVIEW_API)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


@pytest.fixture()
def preview_api():
    return load_preview()


def backend(tmp_path, preview_api, scenario="demo"):
    instance = preview_api.PreviewBackend(tmp_path / "data")
    instance.sync_delay = 0.001
    instance.reset(scenario)
    return instance


def test_demo_scenario_seeds_a_library_with_enrichment(tmp_path, preview_api):
    b = backend(tmp_path, preview_api)
    service = b.require_service()
    health = service.health()
    assert health["configured"] is True
    assert health["has_library"] is True
    assert health["games"] >= 25

    overview = service.overview()
    assert overview["total"] == health["games"]
    assert overview["sections"]

    meta = service.meta(["hades"])
    assert meta["hades"]["genres"]
    assert meta["hades"]["community_rating"]

    hltb = service.hltb(["Hades"])
    assert hltb["Hades"]["main"] > 0

    steam = service.steam_game("Hades")
    assert steam and steam["available"] is True and steam["price"] > 0

    similar = service.similar("hades")
    assert similar["items"]

    suggest = service.suggest()
    assert suggest["items"]


def test_demo_routes_cover_library_stats_and_export(tmp_path, preview_api):
    b = backend(tmp_path, preview_api)
    games = preview_api.handle_api(
        b,
        "GET",
        "/games",
        {"section": ["backlog"], "sort": ["title"], "limit": ["12"]},
        None,
    )
    assert games["items"]
    assert all(game["lists"] for game in games["items"])

    stats = preview_api.handle_api(b, "GET", "/stats", {}, None)
    assert stats["totals"]["total"] >= 25
    assert stats["rating_histogram"]

    overview = preview_api.handle_api(b, "GET", "/overview", {}, None)
    assert overview["total"] == stats["totals"]["total"]

    body, media, name = b.require_service().export("json")
    assert media == "application/json" and name.endswith(".json")
    assert b"games" in body


def test_bare_scenario_has_no_enrichment_and_empty_requires_onboarding(tmp_path, preview_api):
    bare = backend(tmp_path / "bare", preview_api, "bare")
    service = bare.require_service()
    assert service.health()["has_library"] is True
    assert service.meta(["hades"])["hades"] is None
    assert service.hltb(["Hades"])["Hades"] is None
    assert service.steam_game("Hades") is None

    empty = backend(tmp_path / "empty", preview_api, "empty")
    assert empty.require_service().health()["configured"] is False
    with pytest.raises(PluginError) as exc:
        preview_api.handle_api(empty, "GET", "/overview", {}, None)
    assert exc.value.code == "cache_missing"


def test_empty_scenario_completes_onboarding_and_sync(tmp_path, preview_api):
    b = backend(tmp_path / "empty", preview_api, "empty")
    profile = preview_api.handle_api(b, "POST", "/account/preview", {}, {"value": "new_player"})
    assert profile["username"] == "new_player"
    assert profile["counts"]["total"] > 0

    preview_api.handle_api(b, "POST", "/account", {}, {"value": "@new_player"})
    assert b.require_service().health()["configured"] is True

    preview_api.handle_api(b, "POST", "/sync", {}, {})
    deadline = time.time() + 5
    while time.time() < deadline:
        status = preview_api.handle_api(b, "GET", "/sync/status", {}, None)
        if not status["running"]:
            break
        time.sleep(0.01)
    status = preview_api.handle_api(b, "GET", "/sync/status", {}, None)
    assert status["running"] is False and status["phase"] == "done"
    assert b.require_service().health()["has_library"] is True


def test_stale_scenario_marks_the_library_stale(tmp_path, preview_api):
    b = backend(tmp_path / "stale", preview_api, "stale")
    overview = preview_api.handle_api(b, "GET", "/overview", {}, None)
    assert overview["stale"] is True
