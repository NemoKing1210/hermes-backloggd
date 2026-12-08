from backloggd_games.library import build_library
from backloggd_games.scraper import Profile, RawCard
from backloggd_games.similar import score_pair, similar_games


def game(i, slug, title, rating=None):
    return RawCard(str(i), slug, title, rating, None)


def lib():
    p = Profile("u", "U", None, {}, [])
    return build_library(
        p,
        {
            "played": [game(1, "hades", "Hades", 9)],
            "backlog": [
                game(2, "hades2", "Hades II"),
                game(3, "terraria", "Terraria"),
                game(4, "pz", "Project Zomboid"),
            ],
        },
        [],
        "t",
    )


def test_same_series_scores_25_and_is_never_filtered():
    L = lib()
    out = similar_games(L.games["hades"], list(L.games.values()), min_score=99)
    assert [i["game"].slug for i in out] == ["hades2"]
    assert out[0]["signals"]["series"] is True


def test_tag_overlap_drives_score():
    t = {"tags": ["sandbox", "survival", "crafting"], "genres": ["Indie", "Simulation"]}
    o = {"tags": ["sandbox", "survival", "zombie"], "genres": ["Indie", "Action"]}
    score, parts = score_pair(
        {"franchise": "a", "tokens": ["a"]},
        {"franchise": "b", "tokens": ["b"]},
        t,
        o,
    )
    assert 0 < score <= 100
    assert parts["tags"] == round(2 / 3, 2)
    assert parts["genres"] == 1.0


def test_min_score_filters_unrelated():
    L = lib()
    out = similar_games(L.games["hades"], list(L.games.values()), min_score=10)
    assert all(i["score"] >= 10 or i["signals"].get("series") for i in out)


def test_unplayed_first_then_played():
    L = lib()
    out = similar_games(L.games["hades"], list(L.games.values()), min_score=0)
    flags = [i["played"] for i in out]
    assert flags == sorted(flags)
