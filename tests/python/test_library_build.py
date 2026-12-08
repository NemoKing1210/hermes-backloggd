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


def test_from_dict_survives_wrong_shapes_everywhere():
    lib = Library.from_dict(
        {
            "account": ["nope"],
            "games": ["not", "a", "mapping"],
            "favorites": [1, None, "kept"],
            "counts": ["x"],
            "synced_at": 5,
            "version": "1",
        }
    )
    assert lib.account.username == ""
    assert lib.games == {}
    assert lib.favorites == ["kept"]
    assert lib.counts == {}
    assert lib.synced_at == ""
    assert lib.version == 1


def test_from_dict_drops_games_whose_shape_would_crash_a_sort():
    lib = Library.from_dict(
        {
            "games": {
                "good": {
                    "id": "1",
                    "title": "Hades",
                    "statuses": ["completed"],
                    "lists": ["played"],
                    "rating": 9,
                    "favorite": True,
                },
                "no-title": {"id": "2", "statuses": ["played"]},
                "list-fields": {
                    "id": "3",
                    "title": "Bastion",
                    "statuses": "completed",
                    "lists": 5,
                    "rating": "nine",
                    "played_rank": "first",
                    "favorite": "yes",
                },
            }
        }
    )
    assert set(lib.games) == {"good", "list-fields"}
    good = lib.games["good"]
    assert (good.rating, good.favorite, good.statuses, good.lists) == (
        9,
        True,
        ["completed"],
        ["played"],
    )
    odd = lib.games["list-fields"]
    assert (odd.rating, odd.favorite, odd.statuses, odd.lists, odd.played_rank) == (
        None,
        False,
        [],
        [],
        None,
    )
