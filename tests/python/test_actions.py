import pytest

from backloggd_games import actions
from backloggd_games.errors import PluginError
from backloggd_games.library import build_library
from backloggd_games.scraper import Profile, RawCard
from backloggd_games.service import Service


def card(i, slug, title, rating=None):
    return RawCard(id=str(i), slug=slug, title=title, rating=rating, cover=None)


def make_service(tmp_path, monkeypatch, *, synced_at="2026-12-16T00:00:00+00:00"):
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
        synced_at,
    )
    service.library_store.write(library.to_dict())
    return service


def test_write_and_pending_actions_delegate():
    calls = {}

    class S:
        def submit_bot_write(
            self, operation, game=None, fields=None, *, slug=None, game_id=None, source="tool"
        ):
            calls["write"] = (operation, game, fields, slug, game_id, source)
            return {"ok": True, "game": {"slug": game}}

        def approve_pending(self, pending_id):
            calls["approve"] = pending_id
            return {"id": pending_id, "status": "done"}

        def reject_pending(self, pending_id):
            calls["reject"] = pending_id
            return {"id": pending_id, "status": "rejected"}

        def list_pending(self):
            return {"items": [{"id": "p1"}]}

        def auth_status(self):
            return {"connected": True}

    assert actions.write_game(S(), "rate", "Hades", {"rating": 9})["ok"] is True
    assert calls["write"] == ("rate", "Hades", {"rating": 9}, None, None, "tool")
    assert actions.approve_pending(S(), "p1")["status"] == "done"
    assert calls["approve"] == "p1"
    assert actions.reject_pending(S(), "p1")["status"] == "rejected"
    assert calls["reject"] == "p1"
    assert actions.pending_list(S()) == {"items": [{"id": "p1"}]}
    assert actions.auth_status(S()) == {"connected": True}


def test_active_locale_prefers_chat_locale_over_client_locale(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    assert actions.active_locale(service) == "en"
    service.state_store.write({"client_locale": "ru"})
    assert actions.active_locale(service) == "ru"
    service.state_store.write({"client_locale": "ru", "chat_locale": "de"})
    assert actions.active_locale(service) == "de"


def test_status_reports_account_library_and_staleness(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch, synced_at="2000-01-01T00:00:00+00:00")
    status = actions.status(service)
    assert status["configured"] is True
    assert status["username"] == "Nemo"
    assert status["has_library"] is True
    assert status["games"] == 4
    assert status["stale"] is True
    assert status["sync"]["running"] is False


def test_list_games_filters_validates_and_pages(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    result = actions.list_games(service, section="backlog", query="hollow")
    assert result["total"] == 1
    assert [item["title"] for item in result["items"]] == ["Hollow Knight"]

    rated = actions.list_games(service, rating=10)
    assert [item["title"] for item in rated["items"]] == ["Hades"]

    favorites = actions.list_games(service, favorites=True)
    assert [item["title"] for item in favorites["items"]] == ["Hades"]

    paged = actions.list_games(service, limit=2, offset=1, sort="title")
    assert paged["total"] == 4
    assert len(paged["items"]) == 2

    with pytest.raises(PluginError) as exc:
        actions.list_games(service, section="nope")
    assert exc.value.code == "validation_error"
    assert exc.value.params["field"] == "section"

    with pytest.raises(PluginError) as exc:
        actions.list_games(service, sort="nope")
    assert exc.value.params["field"] == "sort"

    with pytest.raises(PluginError) as exc:
        actions.list_games(service, rating=11)
    assert exc.value.params["field"] == "rating"


def test_find_game_resolves_slug_id_title_and_substring(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    assert actions.find_game(service, "hollow-knight").slug == "hollow-knight"
    assert actions.find_game(service, "3").slug == "hollow-knight"
    assert actions.find_game(service, "hollow knight").slug == "hollow-knight"
    assert actions.find_game(service, "celes").slug == "celeste"
    assert actions.find_game(service, "https://backloggd.com/games/celeste/").slug == "celeste"

    with pytest.raises(PluginError) as exc:
        actions.find_game(service, "")
    assert exc.value.code == "validation_error"
    assert exc.value.params["field"] == "game"

    with pytest.raises(PluginError) as exc:
        actions.find_game(service, "nothing-here")
    assert exc.value.code == "game_not_found"


def test_find_game_reports_ambiguous_substring(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    with pytest.raises(PluginError) as exc:
        actions.find_game(service, "hade")
    assert exc.value.code == "game_ambiguous"
    assert exc.value.params["query"] == "hade"
    assert "Hades II" in exc.value.params["names"]


def test_game_detail_includes_series(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    detail = actions.game_detail(service, "hades")
    assert detail["game"]["title"] == "Hades"
    assert [item["title"] for item in detail["series"]] == ["Hades II"]


def test_top_sorts_by_rating_and_suggest_validates_source(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    top = actions.top(service, limit=2)
    assert [item["title"] for item in top] == ["Hades", "Hollow Knight"]

    picks = actions.suggest(service, source="backlog", limit=3)
    assert picks["items"]
    assert all("reasons" in item for item in picks["items"])

    with pytest.raises(PluginError) as exc:
        actions.suggest(service, source="nope")
    assert exc.value.code == "validation_error"
    assert exc.value.params["field"] == "source"


def test_set_language_persists_and_rejects_unknown(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    assert actions.set_language(service, "ru") == "ru"
    assert service.state_store.read({})["chat_locale"] == "ru"
    assert actions.set_language(service, "pt-BR") == "pt"

    with pytest.raises(PluginError) as exc:
        actions.set_language(service, "pl")
    assert exc.value.code == "validation_error"
    assert exc.value.params["field"] == "locale"


def test_setup_account_sets_account_and_starts_sync(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    monkeypatch.setattr(service, "set_account", lambda value: {"username": value})
    started = []
    monkeypatch.setattr(service, "start_sync", lambda: started.append(True) or {"running": True})

    info = actions.setup_account(service, "someone")
    assert info == {"username": "someone"}
    assert started == [True]


def test_start_sync_delegates_to_service(tmp_path, monkeypatch):
    service = make_service(tmp_path, monkeypatch)
    monkeypatch.setattr(service, "start_sync", lambda: {"running": True, "phase": "profile"})
    assert actions.start_sync(service)["phase"] == "profile"
