import pathlib

from backloggd_games.enrich.meta import MetaEnricher, parse_meta_page
from backloggd_games.errors import PluginError
from backloggd_games.http import Response

FIX = pathlib.Path(__file__).parent / "fixtures"


def test_parse_meta_page():
    html = (FIX / "meta_game.html").read_text(encoding="utf-8")
    m = parse_meta_page(html)
    assert m["community_rating"] == 4.1
    assert m["rating_count"] == 2100
    assert m["genres"] == ["Roguelike"]
    assert m["year"] == 2020
    assert len(m["distribution"]) == 5


def test_parse_meta_page_missing_fields():
    m = parse_meta_page("<html><body>nothing</body></html>")
    assert m["community_rating"] is None and m["genres"] == []


def test_parse_live_meta_page_markup():
    html = (FIX / "meta_game_live.html").read_text(encoding="utf-8")
    m = parse_meta_page(html)
    assert m["community_rating"] == 3.7
    assert m["rating_count"] == 7
    assert m["genres"] == ["Shooter"]
    assert m["year"] == 1995
    assert m["plays"] == 15
    assert m["distribution"] == [
        {"stars": 10, "count": 1},
        {"stars": 9, "count": 2},
        {"stars": 8, "count": 1},
        {"stars": 6, "count": 2},
        {"stars": 4, "count": 1},
    ]


def test_cache_hit_and_ttl(tmp_path):
    calls = []

    class Client:
        def get(self, url, headers=None):
            calls.append(url)
            return Response(200, url, "<html></html>", {})

    e = MetaEnricher(tmp_path, client_factory=lambda: Client())
    e.get(["hades"])
    e.get(["hades"])
    assert len(calls) == 1


def test_batch_survives_one_failure(tmp_path):
    class Client:
        def get(self, url, headers=None):
            if "bad" in url:
                raise PluginError("meta_unavailable", status=502)
            return Response(200, url, "<html></html>", {})

    e = MetaEnricher(tmp_path, client_factory=lambda: Client())
    out = e.get(["good", "bad"])
    assert out["bad"] is None and out["good"] is not None
