import pytest

from backloggd_games import i18n


def test_supported_locales():
    assert i18n.SUPPORTED_LOCALES[:2] == ("en", "ru")
    assert len(i18n.SUPPORTED_LOCALES) == 14
    assert "pl" not in i18n.SUPPORTED_LOCALES and "pt-br" not in i18n.SUPPORTED_LOCALES


@pytest.mark.parametrize(
    "given,expected",
    [("ru", "ru"), ("ru-RU", "ru"), ("pt-BR", "pt"), ("zh-Hant", "zh-hant"), ("xx", "en"), ("", "en")],
)
def test_resolve(given, expected):
    assert i18n.resolve(given) == expected


def test_translate_and_fallback():
    assert i18n.translate("meta.name", "ru") == "Backloggd"
    assert i18n.translate("errors.profile_not_found", "ru") != "errors.profile_not_found"
    assert i18n.translate("nope.nothing", "ru") == "nope.nothing"


def test_format_params():
    assert (
        i18n.translate("errors.invalid_username", "en", value="a b")
        == "“a b” is not a valid Backloggd username or profile link."
    )


@pytest.mark.parametrize("n,form", [(1, "one"), (2, "few"), (5, "many"), (21, "one"), (1.5, "other")])
def test_plural_ru(n, form):
    assert i18n.plural_form("ru", n) == form


def test_plural_en():
    assert i18n.plural_form("en", 1) == "one"
    assert i18n.plural_form("en", 2) == "other"


def test_t_plural_picks_variant():
    assert i18n.t_plural("chat.games_count", "ru", 2, count=2) == "2 игры"


def test_write_error_keys_are_translated():
    for code in (
        "auth_required",
        "auth_expired",
        "auth_invalid",
        "auth_mismatch",
        "browser_unavailable",
        "browser_no_session",
        "log_missing",
        "write_failed",
        "write_unconfirmed",
        "write_unsupported",
        "pending_not_found",
        "pending_conflict",
        "pending_expired",
    ):
        assert i18n.translate(f"errors.{code}", "en") != f"errors.{code}"
        assert i18n.translate(f"errors.{code}", "ru") != f"errors.{code}"
    assert "Hades" in i18n.translate("tools.pending_created", "en", operation="status", game="Hades")
