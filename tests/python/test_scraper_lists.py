import pathlib

import pytest

from backloggd_games.errors import PluginError
from backloggd_games.http import Response
from backloggd_games.scraper import (
    fetch_list,
    has_next_page,
    list_url,
    order_url,
    parse_cards,
)

FIX = pathlib.Path(__file__).parent / "fixtures"


def test_urls():
    assert list_url("u", "played") == "https://backloggd.com/u/u/games/played/"
    assert list_url("u", "played", 2) == "https://backloggd.com/u/u/games/played/?page=2"
    assert (
        list_url("u", "completed")
        == "https://backloggd.com/u/u/games/played/game_status:completed/"
    )
    assert list_url("u", "backlog") == "https://backloggd.com/u/u/games/backlog/"
    assert order_url("u") == "https://backloggd.com/u/u/games/played/by/last_played/"


def test_parse_cards():
    cards = parse_cards((FIX / "list_played.html").read_text(encoding="utf-8"))
    assert len(cards) == 40
    assert cards[0].slug and cards[0].id and cards[0].title
    assert [c.rating for c in cards[:3]] == [9, None, 8]
    assert any("&" in c.title for c in cards)
    assert all(c.url.startswith("https://backloggd.com/games/") for c in cards)


def test_parse_cards_tolerates_noise():
    assert parse_cards("<html><body>no cards here</body></html>") == []


def test_has_next_page():
    assert has_next_page((FIX / "list_played.html").read_text(encoding="utf-8"), 40)
    assert not has_next_page((FIX / "list_short.html").read_text(encoding="utf-8"), 3)


def test_fetch_list_paginates_and_dedupes():
    pages = {
        1: (FIX / "list_played.html").read_text(encoding="utf-8"),
        2: (FIX / "list_short.html").read_text(encoding="utf-8"),
    }

    class FakeClient:
        def get(self, url, headers=None):
            page = int(url.rsplit("page=", 1)[1]) if "page=" in url else 1
            return Response(200, url, pages[page], {})

    games = fetch_list(FakeClient(), "u", "played", delay_ms=0)
    assert len(games) == 43


def test_fetch_list_stops_on_cancel():
    class FakeClient:
        def get(self, url, headers=None):
            return Response(200, url, (FIX / "list_played.html").read_text(encoding="utf-8"), {})

    seen = []
    with pytest.raises(PluginError) as e:
        fetch_list(
            FakeClient(),
            "u",
            "played",
            delay_ms=0,
            on_page=seen.append,
            cancelled=lambda: len(seen) >= 1,
        )
    assert e.value.code == "sync_cancelled"
