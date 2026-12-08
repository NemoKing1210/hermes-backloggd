import hashlib
import pathlib

import pytest

from backloggd_games import anubis
from backloggd_games.errors import PluginError
from backloggd_games.http import Response

FIX = pathlib.Path(__file__).parent / "fixtures" / "anubis_challenge.html"


class FakeClient:
    def __init__(self, pages):
        self.pages, self.passed = list(pages), []

    def get(self, url, headers=None):
        if "pass-challenge" in url:
            self.passed.append(url)
            return Response(200, url, "", {})
        return Response(200, url, self.pages.pop(0), {})

    def post(self, url, data, headers=None):
        raise AssertionError(f"pass-challenge is a GET endpoint, posted to {url}")


def test_parse_challenge():
    ch = anubis.parse_challenge(FIX.read_text(encoding="utf-8"))
    assert (ch.id, ch.random_data, ch.difficulty) == ("ch_1", "abc123", 2)
    assert anubis.is_challenge(FIX.read_text(encoding="utf-8"))
    assert anubis.parse_challenge("<html>profile</html>") is None


def test_solve_produces_valid_proof():
    ch = anubis.parse_challenge(FIX.read_text(encoding="utf-8"))
    nonce, digest = anubis.solve(ch)
    assert hashlib.sha256((ch.random_data + str(nonce)).encode()).hexdigest() == digest
    assert digest.startswith("00")


def test_pass_url_has_required_params():
    ch = anubis.parse_challenge(FIX.read_text(encoding="utf-8"))
    url = anubis.pass_url("https://backloggd.com", ch, 5, "00ff", "https://backloggd.com/u/x/", 12)
    assert url.startswith("https://backloggd.com/.within.website/x/cmd/anubis/api/pass-challenge?")
    for part in ("id=ch_1", "nonce=5", "response=00ff", "redir="):
        assert part in url


def test_solve_page_returns_unblocked_page():
    client = FakeClient(["<html>profile</html>"])
    page = anubis.solve_page(client, "https://backloggd.com/u/x/", FIX.read_text(encoding="utf-8"))
    assert page == "<html>profile</html>"
    assert len(client.passed) == 1
    assert "pass-challenge" in client.passed[0]


def test_solve_page_retries_once():
    client = FakeClient([FIX.read_text(encoding="utf-8")])
    with pytest.raises(PluginError) as caught:
        anubis.solve_page(client, "https://backloggd.com/u/x/", FIX.read_text(encoding="utf-8"))
    assert caught.value.code == "anubis_failed"
