import pytest

from backloggd_games.enrich.hltb import HltbEnricher
from backloggd_games.errors import PluginError
from backloggd_games.http import Response


def make_client(payload, init_token="tok"):
    class Client:
        def __init__(self):
            self.calls = []

        def get(self, url, headers=None):
            self.calls.append(("GET", url, headers))
            return Response(200, url, f'{{"token":"{init_token}"}}', {})

        def post(self, url, data=None, headers=None):
            self.calls.append(("POST", url, headers))
            return Response(200, url, payload, {})

    return Client()


def test_parses_hours(tmp_path):
    client = make_client(
        '{"data":[{"game_name":"Hades","comp_main":75600,"comp_plus":90000,"comp_100":120000}]}'
    )
    e = HltbEnricher(tmp_path, client_factory=lambda: client)
    out = e.get(["Hades"])["Hades"]
    assert out["main"] == 21.0 and out["main_extra"] == 25.0 and out["completionist"] == 33.3
    assert any(c[0] == "POST" and c[2] and "x-auth-token" in c[2] for c in client.calls)


def test_requires_token_from_init(tmp_path):
    client = make_client("{}", init_token="secret")
    e = HltbEnricher(tmp_path, client_factory=lambda: client)
    e.get(["Hades"])
    assert any("search/site/init" in c[1] for c in client.calls)


def test_strict_matching_never_substitutes(tmp_path):
    client = make_client('{"data":[{"game_name":"Hades II","comp_main":3600}]}')
    e = HltbEnricher(tmp_path, client_factory=lambda: client)
    assert e.get(["Hades"])["Hades"] is None


def test_not_found_cached(tmp_path):
    client = make_client('{"data":[]}')
    e = HltbEnricher(tmp_path, client_factory=lambda: client)
    e.get(["Nope"])
    n = len(client.calls)
    e.get(["Nope"])
    assert len(client.calls) == n


def test_403_refreshes_token_once(tmp_path):
    class Client:
        def __init__(self):
            self.calls = []
            self.posts = 0

        def get(self, url, headers=None):
            self.calls.append(("GET", url, headers))
            return Response(200, url, f'{{"token":"t{len(self.calls)}"}}', {})

        def post(self, url, data=None, headers=None):
            self.calls.append(("POST", url, headers))
            self.posts += 1
            if self.posts == 1:
                return Response(403, url, "", {})
            return Response(200, url, '{"data":[{"game_name":"Hades","comp_main":3600}]}', {})

    client = Client()
    e = HltbEnricher(tmp_path, client_factory=lambda: client)
    out = e.get(["Hades"])["Hades"]
    assert out["main"] == 1.0
    assert client.posts == 2


def test_requests_send_the_site_referer(tmp_path):
    client = make_client('{"data":[{"game_name":"Hades","comp_main":3600}]}')
    e = HltbEnricher(tmp_path, client_factory=lambda: client)
    e.get(["Hades"])
    assert client.calls
    for method, url, headers in client.calls:
        assert "howlongtobeat.com" in (headers or {}).get("referer", ""), (method, url)


def test_429_raises_rate_limited(tmp_path):
    class Client:
        def get(self, url, headers=None):
            return Response(200, url, '{"token":"tok"}', {})

        def post(self, url, data=None, headers=None):
            return Response(429, url, "", {})

    e = HltbEnricher(tmp_path, client_factory=lambda: Client())
    with pytest.raises(PluginError) as caught:
        e.get(["Hades"])
    assert caught.value.code == "rate_limited"


def test_transient_failure_is_not_cached(tmp_path):
    class Client:
        def __init__(self):
            self.calls = 0

        def get(self, url, headers=None):
            self.calls += 1
            return Response(500, url, "", {})

    client = Client()
    e = HltbEnricher(tmp_path, client_factory=lambda: client)
    assert e.get(["Hades"])["Hades"] is None
    assert e.store.read({}) == {}
    e.get(["Hades"])
    assert client.calls == 2
