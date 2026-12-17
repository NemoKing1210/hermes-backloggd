import host_browser
import pytest

from backloggd_games.errors import PluginError

COOKIES = [
    {"name": "_backloggd_session", "value": "sess", "domain": ".backloggd.com"},
    {"name": "csrftoken", "value": "x", "domain": "www.backloggd.com"},
    {"name": "other", "value": "y", "domain": ".example.com"},
]


def test_filter_cookie_header_keeps_only_backloggd():
    assert host_browser.filter_cookie_header(COOKIES) == "_backloggd_session=sess; csrftoken=x"


def test_filter_cookie_header_drops_expired_cookies():
    now = 2_000_000_000
    cookies = [
        {"name": "old", "value": "1", "domain": ".backloggd.com", "expires": 1},
        {"name": "live", "value": "2", "domain": ".backloggd.com", "expires": now + 100},
    ]
    assert host_browser.filter_cookie_header(cookies, now=now) == "live=2"


def test_read_cookie_header_returns_bridge_value(monkeypatch):
    monkeypatch.setattr(host_browser, "_all_cookies", lambda: COOKIES)
    assert host_browser.read_backloggd_cookie_header() == "_backloggd_session=sess; csrftoken=x"


def test_read_cookie_header_maps_errors(monkeypatch):
    monkeypatch.setattr(
        host_browser,
        "_all_cookies",
        lambda: (_ for _ in ()).throw(PluginError("browser_unavailable", status=503)),
    )
    with pytest.raises(PluginError) as exc:
        host_browser.read_backloggd_cookie_header()
    assert exc.value.code == "browser_unavailable"
    monkeypatch.setattr(
        host_browser,
        "_all_cookies",
        lambda: [{"name": "other", "value": "1", "domain": ".example.com"}],
    )
    with pytest.raises(PluginError) as exc:
        host_browser.read_backloggd_cookie_header()
    assert exc.value.code == "browser_no_session"
