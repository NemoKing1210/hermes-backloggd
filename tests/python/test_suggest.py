from backloggd_games.library import build_library
from backloggd_games.scraper import Profile, RawCard
from backloggd_games.suggest import suggest


def build():
    p = Profile("u", "U", None, {}, [])

    def c(i, s, t, r=None):
        return RawCard(str(i), s, t, r, None)

    return build_library(
        p,
        {
            "completed": [c(1, "hades", "Hades", 10), c(2, "bf1", "Battlefield 1", 8)],
            "backlog": [
                c(3, "hades2", "Hades II"),
                c(4, "bf4", "Battlefield 4"),
                c(5, "bfv", "Battlefield V"),
                c(6, "bf3", "Battlefield 3"),
                c(9, "oblivion", "The Elder Scrolls: Oblivion"),
            ],
            "wishlist": [c(7, "celeste", "Celeste")],
            "shelved": [c(8, "skyrim", "Skyrim")],
        },
        [],
        "t",
    )


def test_series_played_boosts_and_codes():
    out = suggest(build(), limit=5)
    hades2 = next(i for i in out if i["game"].slug == "hades2")
    assert hades2["score"] == 5.0
    assert hades2["reasons"][0] == {
        "code": "series_played",
        "params": {"title": "Hades", "rating": 10},
    }


def test_wishlist_adds_point_and_reason():
    out = suggest(build(), limit=10)
    celeste = next(i for i in out if i["game"].slug == "celeste")
    assert celeste["score"] == 1.0
    assert {"code": "wishlist", "params": {}} in celeste["reasons"]
    assert {"code": "new_series", "params": {}} in celeste["reasons"]


def test_dropped_series_penalized_and_own_franchise_capped():
    out = suggest(build(), limit=10)
    bf = [i for i in out if i["game"].franchise == "battlefield"]
    assert len(bf) <= 2
    for item in bf:
        assert item["score"] == 4.0


def test_source_filter_and_dropped_exclusion():
    assert all(i["game"].slug != "skyrim" for i in suggest(build(), limit=20))
    wl = suggest(build(), source="wishlist", limit=20)
    assert [i["game"].slug for i in wl] == ["celeste"]


def test_sorted_by_score_then_rating():
    scores = [i["score"] for i in suggest(build(), limit=10)]
    assert scores == sorted(scores, reverse=True)
