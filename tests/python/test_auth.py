from pathlib import Path

import pytest

from backloggd_games import auth
from backloggd_games.errors import PluginError

FIXTURES = Path(__file__).parent / "fixtures"


def test_parse_logged_in_page_extracts_session_identity():
    html = (FIXTURES / "logged_in_page.html").read_text(encoding="utf-8")
    parsed = auth.parse_logged_in_page(html)
    assert parsed == {
        "logged_in": True,
        "username": "NemoKing",
        "user_id": 4242,
        "csrf_token": "csrf-test-token",
    }


def test_parse_signed_out_page_is_not_logged_in():
    html = (FIXTURES / "signed_out_page.html").read_text(encoding="utf-8")
    parsed = auth.parse_logged_in_page(html)
    assert parsed["logged_in"] is False
    assert parsed["user_id"] is None
    assert parsed["username"] == ""


def test_auth_token_input_fallback():
    html = (
        '<input type="hidden" name="authenticity_token" value=" tok123 ">'
        '<div user_id="7"><a href="/u/Some_One/">Some One</a></div>'
    )
    parsed = auth.parse_logged_in_page(html)
    assert parsed["csrf_token"] == "tok123"
    assert parsed["username"] == "Some_One"
    assert parsed["user_id"] == 7


def test_parse_cookie_header_accepts_browser_header():
    assert auth.parse_cookie_header("Cookie: _backloggd_session=abc123; other=1") == {
        "_backloggd_session": "abc123",
        "other": "1",
    }


def test_parse_cookie_header_rejects_empty_and_malformed_without_echo():
    for value in ("", "   ", "Cookie:", "not-a-cookie", "=value"):
        with pytest.raises(PluginError) as exc:
            auth.parse_cookie_header(value)
        assert exc.value.code == "auth_invalid"
        if value.strip():
            assert value.strip() not in str(exc.value.params)
            assert value.strip() not in exc.value.detail
