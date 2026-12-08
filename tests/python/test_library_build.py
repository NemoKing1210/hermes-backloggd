from backloggd_games.library import build_library, franchise, search_key, tokens
from backloggd_games.models import Library
from backloggd_games.scraper import Profile, RawCard


def card(i, slug, title, rating=None):
    return RawCard(id=str(i), slug=slug, title=title, rating=rating, cover=f"https://c/{slug}.jpg")


def profile(favs=()):
    return Profile("u", "User", "a.jpg", {"played": 3}, list(favs))


def test_merge_across_lists_keeps_all_statuses():
    lib = build_library(
        profile(),
        {
            "completed": [card(1, "hades", "Hades", 9)],
            "played": [card(1, "hades", "Hades", 9)],
            "wishlist": [card(2, "celeste", "Celeste")],
        },
        [],
        "2026-01-01T00:00:00Z",
    )
    g = lib.games["hades"]
    assert g.statuses == ["completed"]
    assert set(g.lists) == {"completed", "played"}
    assert g.rating == 9
    assert g.favorite is False


def test_favorites_mark_by_slug():
    favs = [card(9, "hades", "Hades")]
    lib = build_library(profile(favs), {"played": [card(1, "hades", "Hades")]}, [], "t")
    assert lib.games["hades"].favorite is True
    assert lib.favorites == ["hades"]


def test_played_rank_from_order():
    lib = build_library(
        profile(),
        {"played": [card(1, "a", "A"), card(2, "b", "B")]},
        [card(2, "b", "B"), card(1, "a", "A")],
        "t",
    )
    assert lib.games["b"].played_rank == 0
    assert lib.games["a"].played_rank == 1


def test_tokens_and_franchise():
    assert tokens("S.T.A.L.K.E.R.: Clear Sky") == ["stalker", "clear", "sky"]
    assert franchise(tokens("Dead Space")) == "dead space"
    assert franchise(tokens("Hades II")) == "hades"
    assert search_key("S.T.A.L.K.E.R.") == "stalker"


def test_empty_library_is_valid():
    lib = build_library(profile(), {}, [], "t")
    assert lib.games == {} and lib.counts.get("total", 0) == 0


def test_library_roundtrip():
    lib = build_library(profile(), {"played": [card(1, "a", "A")]}, [], "t")
    assert Library.from_dict(lib.to_dict()).to_dict() == lib.to_dict()
