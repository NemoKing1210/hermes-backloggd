import pytest

from backloggd_games.errors import PluginError
from backloggd_games.http import HttpClient, Response


class FakeOpener:
    def __init__(self, script):
        self.script, self.calls = list(script), []

    def open(self, req, timeout=None):
        self.calls.append(req.full_url)
        status, body, headers = self.script.pop(0)
        return Response(status, req.full_url, body, headers)


def test_retries_5xx_then_succeeds(tmp_path):
    op = FakeOpener([(503, "busy", {}), (503, "busy", {}), (200, "ok", {})])
    c = HttpClient(tmp_path / "c.txt", opener=op, sleep=lambda s: None)
    assert c.get("https://example.test/x").text == "ok"
    assert len(op.calls) == 3


def test_retry_after_is_honored(tmp_path):
    slept = []
    op = FakeOpener([(429, "", {"retry-after": "7"}), (200, "ok", {})])
    c = HttpClient(tmp_path / "c.txt", opener=op, sleep=slept.append)
    c.get("https://example.test/x")
    assert 7.0 in slept


def test_gives_up_with_network_error(tmp_path):
    op = FakeOpener([(500, "", {})] * 3)
    c = HttpClient(tmp_path / "c.txt", opener=op, sleep=lambda s: None)
    with pytest.raises(PluginError) as e:
        c.get("https://example.test/x")
    assert e.value.code == "network_error"


def test_rejects_oversized_body(tmp_path):
    op = FakeOpener([(200, "x" * 50, {})])
    c = HttpClient(tmp_path / "c.txt", opener=op, max_bytes=10)
    with pytest.raises(PluginError) as e:
        c.get("https://example.test/x")
    assert e.value.code == "response_too_large"


def test_cookies_persist_between_clients(tmp_path):
    op = FakeOpener([(200, "ok", {"set-cookie": "session=abc; Path=/"})])
    HttpClient(tmp_path / "c.txt", opener=op, sleep=lambda s: None).get("https://example.test/")
    assert (tmp_path / "c.txt").exists()
    assert "session=abc" in (tmp_path / "c.txt").read_text()
