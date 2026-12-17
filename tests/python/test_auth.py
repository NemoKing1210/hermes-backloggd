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


from backloggd_games.http import Response


def http_response(status, text, headers=None):
    return Response(status, "https://backloggd.com/", text, headers or {})


def make_auth(tmp_path, page_html):
    calls = []

    class FakeClient:
        def __init__(self):
            self.cookies = {}

        def add_cookie(self, name, value, **kwargs):
            self.cookies[name] = value

        def get(self, url, headers=None):
            calls.append(("GET", url, headers))
            if url.rstrip("/") == "https://backloggd.com":
                return http_response(200, page_html)
            return http_response(404, "")

        def delete(self, url, headers=None):
            calls.append(("DELETE", url, headers))
            return http_response(200, "{}")

        def close(self):
            pass

    client = FakeClient()
    manager = auth.AuthManager(tmp_path / "data", client_factory=lambda: client)
    return manager, client, calls


def test_connect_manual_saves_session_without_cookie_secrets(tmp_path):
    html = (FIXTURES / "logged_in_page.html").read_text(encoding="utf-8")
    manager, client, calls = make_auth(tmp_path, html)
    status = manager.connect_manual("Cookie: _backloggd_session=abc123; other=1")
    assert status["connected"] is True
    assert status["source"] == "manual"
    assert status["username"] == "NemoKing"
    assert status["user_id"] == 4242
    assert status["browserAvailable"] is False
    assert client.cookies == {"_backloggd_session": "abc123", "other": "1"}
    assert calls and calls[0][0] == "GET"
    session_text = manager.session_path.read_text(encoding="utf-8")
    assert "_backloggd_session" not in session_text and "abc123" not in session_text
    assert manager.status() == status


def test_connect_manual_rejects_signed_out_page(tmp_path):
    html = (FIXTURES / "signed_out_page.html").read_text(encoding="utf-8")
    manager, _client, _calls = make_auth(tmp_path, html)
    with pytest.raises(PluginError) as exc:
        manager.connect_manual("_backloggd_session=abc123")
    assert exc.value.code == "auth_invalid"
    assert not manager.session_path.exists()


def test_connect_manual_rejects_malformed_cookie_without_echo(tmp_path):
    html = (FIXTURES / "logged_in_page.html").read_text(encoding="utf-8")
    manager, _client, _calls = make_auth(tmp_path, html)
    raw = "broken-cookie-value"
    with pytest.raises(PluginError) as exc:
        manager.connect_manual(raw)
    assert exc.value.code == "auth_invalid"
    assert raw not in str(exc.value.params)
    assert raw not in exc.value.detail


def test_require_session_errors_and_disconnect(tmp_path):
    html = (FIXTURES / "logged_in_page.html").read_text(encoding="utf-8")
    manager, _client, _calls = make_auth(tmp_path, html)
    with pytest.raises(PluginError) as exc:
        manager.require_session()
    assert exc.value.code == "auth_required"
    manager.connect_manual("_backloggd_session=abc123")
    assert manager.require_session()["user_id"] == 4242
    manager.cookies_path.unlink()
    with pytest.raises(PluginError) as exc:
        manager.require_session()
    assert exc.value.code == "auth_expired"
    manager.connect_manual("_backloggd_session=abc123")
    status = manager.disconnect()
    assert status["connected"] is False
    assert not manager.session_path.exists()
    assert not manager.cookies_path.exists()


def test_refresh_csrf_updates_session(tmp_path):
    logged_in = (FIXTURES / "logged_in_page.html").read_text(encoding="utf-8")
    manager, _client, _calls = make_auth(tmp_path, logged_in)
    manager.connect_manual("_backloggd_session=abc123")
    refreshed = logged_in.replace("csrf-test-token", "csrf-new-token")
    _client.get = lambda url, headers=None: http_response(200, refreshed)
    token = manager.refresh_csrf()
    assert token == "csrf-new-token"
    session = manager.require_session()
    assert session["csrf_token"] == "csrf-new-token"
    assert session["last_validated_at"] >= session["connected_at"]


def test_failed_reconnect_keeps_previous_session_and_cookies(tmp_path):
    logged_in = (FIXTURES / "logged_in_page.html").read_text(encoding="utf-8")
    signed_out = (FIXTURES / "signed_out_page.html").read_text(encoding="utf-8")
    manager, client, _calls = make_auth(tmp_path, logged_in)
    manager.connect_manual("Cookie: _backloggd_session=good")
    session_before = manager.session_path.read_text(encoding="utf-8")
    cookies_before = manager.cookies_path.read_bytes()
    client.get = lambda url, headers=None: http_response(200, signed_out)
    with pytest.raises(PluginError) as exc:
        manager.connect_manual("Cookie: _backloggd_session=evil")
    assert exc.value.code == "auth_invalid"
    assert manager.session_path.read_text(encoding="utf-8") == session_before
    assert manager.cookies_path.read_bytes() == cookies_before
    assert not list(manager.data_dir.glob(".auth-cookies-*.tmp"))
    assert manager.status()["connected"] is True
    assert manager.require_session()["user_id"] == 4242


def test_failed_first_connect_leaves_no_secret_files(tmp_path):
    signed_out = (FIXTURES / "signed_out_page.html").read_text(encoding="utf-8")
    manager, _client, _calls = make_auth(tmp_path, signed_out)
    with pytest.raises(PluginError):
        manager.connect_manual("_backloggd_session=abc123")
    assert not manager.session_path.exists()
    assert not manager.cookies_path.exists()
    assert not list(manager.data_dir.glob(".auth-cookies-*.tmp"))


def test_refresh_csrf_rejects_account_switch(tmp_path):
    logged_in = (FIXTURES / "logged_in_page.html").read_text(encoding="utf-8")
    manager, client, _calls = make_auth(tmp_path, logged_in)
    manager.connect_manual("_backloggd_session=abc123")
    switched = logged_in.replace('user_id="4242"', 'user_id="999"').replace(
        "csrf-test-token", "csrf-other"
    )
    client.get = lambda url, headers=None: http_response(200, switched)
    with pytest.raises(PluginError) as exc:
        manager.refresh_csrf()
    assert exc.value.code == "auth_mismatch"
    assert manager.require_session()["csrf_token"] == "csrf-test-token"


def test_http_client_uses_configured_delay(tmp_path):
    manager = auth.AuthManager(tmp_path / "data", delay_getter=lambda: 1.25)
    client = manager._new_client(tmp_path / "data" / "c.txt")
    assert client.delay == 1.25
