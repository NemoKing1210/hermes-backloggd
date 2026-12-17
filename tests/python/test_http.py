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


def test_add_cookie_persists_and_delete_method_exists(tmp_path):
    c = HttpClient(tmp_path / "c.txt", opener=FakeOpener([]), sleep=lambda s: None)
    c.add_cookie("_backloggd_session", "abc")
    assert "_backloggd_session" in (tmp_path / "c.txt").read_text()
    assert hasattr(c, "delete")


def test_delete_uses_delete_method(tmp_path):
    seen = []

    class Opener:
        def open(self, req, timeout=None):
            seen.append(req.get_method())
            return Response(200, req.full_url, "{}", {})

    c = HttpClient(tmp_path / "c.txt", opener=Opener(), sleep=lambda s: None)
    r = c.delete("https://backloggd.com/playthrough/1", headers={"x-csrf-token": "t"})
    assert r.status == 200
    assert seen == ["DELETE"]


def test_post_and_delete_do_not_retry_5xx_or_429(tmp_path):
    for method in ("post", "delete"):
        for status in (429, 500):
            op = FakeOpener([(status, "busy", {})] * 3)
            c = HttpClient(tmp_path / "c.txt", opener=op, sleep=lambda s: None)
            if method == "post":
                response = c.post("https://example.test/x", {"a": 1})
            else:
                response = c.delete("https://example.test/x")
            assert response.status == status
            assert len(op.calls) == 1


def test_delete_does_not_retry_network_error(tmp_path):
    class RaisingOpener:
        def __init__(self):
            self.calls = 0

        def open(self, req, timeout=None):
            self.calls += 1
            raise OSError("timed out")

    op = RaisingOpener()
    c = HttpClient(tmp_path / "c.txt", opener=op, sleep=lambda s: None)
    with pytest.raises(PluginError) as exc:
        c.delete("https://example.test/x")
    assert exc.value.code == "network_error"
    assert op.calls == 1
