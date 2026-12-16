import pytest

from backloggd_games import i18n
from backloggd_games.service import Service


@pytest.fixture
def s(tmp_path, monkeypatch):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    return Service(data_dir=tmp_path / "data")


def test_unconfigured_is_localized(s):
    assert s.chat_reply("", "ru") == i18n.translate("chat.not_configured", "ru")


def test_lang_switch_persists_in_state(s):
    out = s.chat_reply("lang ru", "en")
    assert "ru" in out.lower()
    assert s.state_store.read({})["chat_locale"] == "ru"


def test_lang_rejects_unknown(s):
    s.chat_reply("lang pl", "en")
    assert s.state_store.read({}).get("chat_locale") != "pl"


def test_chat_uses_the_desktop_locale_when_none_was_chosen(s):
    s.set_client_locale("ru")
    assert s.chat_reply("", "en") == i18n.translate("chat.not_configured", "ru")


def test_an_explicit_chat_locale_beats_the_desktop_locale(s):
    s.set_client_locale("ru")
    s.chat_reply("lang de", "en")
    assert s.chat_reply("", "en") == i18n.translate("chat.not_configured", "de")


def test_setup_validates_and_starts_sync(s, monkeypatch):
    monkeypatch.setattr(s, "set_account", lambda v: {"username": v})
    monkeypatch.setattr(s, "start_sync", lambda: {"running": True})
    out = s.chat_reply("setup someone", "en")
    assert "someone" in out


def test_search_without_library_is_friendly(s):
    out = s.chat_reply("hades", "en")
    assert "Backloggd" in out and "Traceback" not in out


def test_register_adds_games_command():
    import importlib.util
    from pathlib import Path

    root = Path(__file__).resolve().parents[2]
    spec = importlib.util.spec_from_file_location("hermes_backloggd_plugin", root / "__init__.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)

    registered = {}

    class Ctx:
        def register_command(self, name, **kwargs):
            registered[name] = kwargs

    module.register(Ctx())

    assert set(registered) == {"games"}
    assert registered["games"]["args_hint"].startswith("[help|status|setup")
    assert callable(registered["games"]["handler"])


def test_help_and_russian_aliases(s):
    english = s.chat_reply("help", "en")
    assert "/games status" in english and "/games suggest" in english
    assert s.chat_reply("помощь", "en") == english
    assert s.chat_reply("справка", "en") == english
    assert s.chat_reply("?", "en") == english

    assert s.chat_reply("статус", "ru") == i18n.translate("chat.not_configured", "ru")
    s.chat_reply("язык de", "en")
    assert s.state_store.read({})["chat_locale"] == "de"


def test_section_and_sync_aliases_work_with_a_library(s, monkeypatch):
    from backloggd_games.library import build_library
    from backloggd_games.scraper import Profile, RawCard

    lib = build_library(
        Profile("u", "U", None, {}, []),
        {
            "completed": [RawCard("1", "hades", "Hades", 10, None)],
            "played": [RawCard("1", "hades", "Hades", 10, None)],
            "backlog": [RawCard("2", "celeste", "Celeste", None, None)],
        },
        [],
        "t",
    )
    s.library_store.write(lib.to_dict())
    s.update_config({"account": {"username": "u"}})

    assert "Celeste" in s.chat_reply("бэклог", "ru")
    assert "Hades" in s.chat_reply("топ 1", "ru")
    assert "Hades" in s.chat_reply("пройдено", "ru")
    suggestions = s.chat_reply("посоветуй 1", "ru")
    assert "Celeste" in suggestions

    started = []
    monkeypatch.setattr(s, "start_sync", lambda: started.append(True) or {"running": True})
    assert s.chat_reply("синхронизация", "ru")
    assert started == [True]

    monkeypatch.setattr(s, "set_account", lambda value: {"username": value})
    assert "someone" in s.chat_reply("аккаунт someone", "ru")
