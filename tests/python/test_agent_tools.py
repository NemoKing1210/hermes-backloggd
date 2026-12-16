import json

from backloggd_games import agent_tools
from backloggd_games.library import build_library
from backloggd_games.scraper import Profile, RawCard
from backloggd_games.service import Service


def card(i, slug, title, rating=None):
    return RawCard(id=str(i), slug=slug, title=title, rating=rating, cover=None)


def make_service(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    service = Service(data_dir=tmp_path / "data")
    service.update_config({"account": {"username": "Nemo"}})
    library = build_library(
        Profile("Nemo", "Nemo", None, {}, [card(1, "hades", "Hades", 10)]),
        {
            "completed": [card(1, "hades", "Hades", 10)],
            "played": [card(1, "hades", "Hades", 10)],
            "backlog": [card(2, "hades-ii", "Hades II"), card(3, "hollow-knight", "Hollow Knight", 9)],
            "wishlist": [card(4, "celeste", "Celeste", 8)],
        },
        [],
        "2026-12-16T00:00:00+00:00",
    )
    service.library_store.write(library.to_dict())
    return service


def parse(result):
    assert isinstance(result, str)
    return json.loads(result)


EXPECTED_TOOLS = [
    "backloggd_status",
    "backloggd_list",
    "backloggd_game",
    "backloggd_stats",
    "backloggd_suggest",
    "backloggd_top",
    "backloggd_sync",
    "backloggd_setup",
    "backloggd_lang",
]


def test_schemas_cover_all_tools():
    names = [schema["name"] for schema in agent_tools.TOOL_SCHEMAS]
    assert names == EXPECTED_TOOLS
    for schema in agent_tools.TOOL_SCHEMAS:
        assert schema["description"].strip()
        assert schema["parameters"]["type"] == "object"
        assert isinstance(schema["parameters"]["properties"], dict)
        assert isinstance(schema["parameters"]["required"], list)
    list_schema = next(s for s in agent_tools.TOOL_SCHEMAS if s["name"] == "backloggd_list")
    assert "backlog" in list_schema["parameters"]["properties"]["section"]["enum"]
    assert "rating" in list_schema["parameters"]["properties"]["sort"]["enum"]


def test_status_returns_structured_health(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    handlers = agent_tools.build_handlers(lambda: service)
    result = parse(handlers["backloggd_status"]({}))
    assert result["ok"] is True
    assert result["configured"] is True
    assert result["username"] == "Nemo"
    assert result["games"] == 4
    assert result["sync"]["running"] is False


def test_list_and_game_handlers_use_shared_actions(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    handlers = agent_tools.build_handlers(lambda: service)

    listed = parse(handlers["backloggd_list"]({"section": "backlog", "limit": 10}))
    assert listed["ok"] is True
    assert listed["total"] == 2
    assert {item["slug"] for item in listed["items"]} == {"hades-ii", "hollow-knight"}

    searched = parse(handlers["backloggd_list"]({"query": "celeste"}))
    assert [item["slug"] for item in searched["items"]] == ["celeste"]

    game = parse(handlers["backloggd_game"]({"query": "hollow knight"}, session_id="s1"))
    assert game["ok"] is True
    assert game["game"]["title"] == "Hollow Knight"
    assert game["series"] == []

    series = parse(handlers["backloggd_game"]({"query": "hades"}))
    assert series["ok"] is True
    assert [item["title"] for item in series["series"]] == ["Hades II"]


def test_game_ambiguous_and_validation_errors_are_structured_json(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    handlers = agent_tools.build_handlers(lambda: service)

    ambiguous = parse(handlers["backloggd_game"]({"query": "hade"}))
    assert ambiguous["ok"] is False
    assert ambiguous["error"]["code"] == "game_ambiguous"
    assert "Hades II" in ambiguous["error"]["params"]["names"]
    assert ambiguous["error"]["message"]

    missing = parse(handlers["backloggd_game"]({}))
    assert missing["ok"] is False
    assert missing["error"]["code"] == "validation_error"
    assert missing["error"]["params"]["field"] == "game"

    bad_sort = parse(handlers["backloggd_list"]({"sort": "nope"}))
    assert bad_sort["ok"] is False
    assert bad_sort["error"]["code"] == "validation_error"

    bad_limit = parse(handlers["backloggd_top"]({"limit": "many"}))
    assert bad_limit["ok"] is False
    assert bad_limit["error"]["code"] == "validation_error"


def test_stats_suggest_and_top_handlers(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    handlers = agent_tools.build_handlers(lambda: service)

    stats = parse(handlers["backloggd_stats"]({}))
    assert stats["ok"] is True
    assert stats["totals"]["total"] == 4
    assert stats["totals"]["rated"] == 3

    top = parse(handlers["backloggd_top"]({"limit": 2}))
    assert top["ok"] is True
    assert [item["title"] for item in top["games"]] == ["Hades", "Hollow Knight"]

    suggestions = parse(handlers["backloggd_suggest"]({"source": "backlog", "limit": 2}))
    assert suggestions["ok"] is True
    assert suggestions["items"]
    assert suggestions["source"] == "backlog"

    bad_source = parse(handlers["backloggd_suggest"]({"source": "shelf"}))
    assert bad_source["ok"] is False
    assert bad_source["error"]["code"] == "validation_error"
    assert bad_source["error"]["params"]["field"] == "source"


def test_sync_setup_and_lang_handlers(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    handlers = agent_tools.build_handlers(lambda: service)

    monkeypatch.setattr(service, "set_account", lambda value: {"username": value})
    started = []
    monkeypatch.setattr(service, "start_sync", lambda: started.append(True) or {"running": True})
    setup = parse(handlers["backloggd_setup"]({"value": "someone"}))
    assert setup["ok"] is True
    assert setup["username"] == "someone"
    assert started == [True]

    sync = parse(handlers["backloggd_sync"]({}))
    assert sync["ok"] is True
    assert sync["sync"]["running"] is True

    lang = parse(handlers["backloggd_lang"]({"locale": "ru"}))
    assert lang["ok"] is True
    assert lang["locale"] == "ru"
    assert service.state_store.read({})["chat_locale"] == "ru"

    bad_lang = parse(handlers["backloggd_lang"]({"locale": "pl"}))
    assert bad_lang["ok"] is False
    assert bad_lang["error"]["code"] == "validation_error"
    assert bad_lang["error"]["params"]["field"] == "locale"

    missing_setup = parse(handlers["backloggd_setup"]({}))
    assert missing_setup["ok"] is False
    assert missing_setup["error"]["params"]["field"] == "value"


def test_unexpected_errors_and_missing_library_stay_json(tmp_path, monkeypatch):
    class Broken:
        @property
        def state_store(self):
            raise RuntimeError("boom")

        def __getattr__(self, name):
            raise RuntimeError("boom")

    broken_handlers = agent_tools.build_handlers(lambda: Broken())
    broken = parse(broken_handlers["backloggd_status"]({}))
    assert broken["ok"] is False
    assert broken["error"]["code"] == "unknown"
    assert broken["error"]["message"]

    empty = Service(data_dir=tmp_path / "empty")
    empty_handlers = agent_tools.build_handlers(lambda: empty)
    result = parse(empty_handlers["backloggd_list"]({}))
    assert result["ok"] is False
    assert result["error"]["code"] == "cache_missing"


def test_register_tools_uses_public_context_api():
    recorded = []

    class FakeCtx:
        def register_tool(self, **kwargs):
            recorded.append(kwargs)

    agent_tools.register_tools(FakeCtx())
    assert [item["name"] for item in recorded] == EXPECTED_TOOLS
    assert all(item["toolset"] == "backloggd" for item in recorded)
    assert all(callable(item["handler"]) for item in recorded)
    assert all(item["schema"]["name"] == item["name"] for item in recorded)

    class CommandOnlyCtx:
        pass

    agent_tools.register_tools(CommandOnlyCtx())
