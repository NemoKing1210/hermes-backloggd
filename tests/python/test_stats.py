from backloggd_games.library import build_library
from backloggd_games.scraper import Profile, RawCard
from backloggd_games.stats import compute_stats


def build():
    p = Profile("u", "U", None, {}, [])

    def c(i, s, t, r=None):
        return RawCard(str(i), s, t, r, None)

    return build_library(
        p,
        {
            "completed": [c(1, "hades", "Hades", 9), c(2, "celeste", "Celeste", 10)],
            "playing": [c(3, "doom", "DOOM Eternal", 8)],
            "backlog": [c(4, "hl", "Half-Life 2")],
            "wishlist": [c(5, "hk", "Hollow Knight")],
            "shelved": [c(6, "skyrim", "Skyrim", 6)],
        },
        [],
        "t",
    )


def test_partition_is_non_overlapping_and_sums_to_total():
    s = compute_stats(build())
    assert sum(row["count"] for row in s["status_partition"]) == s["totals"]["total"] == 6
    assert {row["id"] for row in s["status_partition"]} == {
        "completed",
        "playing",
        "dropped",
        "played_only",
        "backlog",
        "wishlist",
    }


def test_ratings():
    s = compute_stats(build())
    assert s["totals"]["rated"] == 4
    assert s["totals"]["average_rating"] == 8.2
    assert s["rating_bands"] == {"high": 3, "mid": 1, "low": 0}
    assert next(r["count"] for r in s["rating_histogram"] if r["rating"] == 10) == 1
    assert s["rating_histogram"][-1] == {"rating": "unrated", "count": 2}


def test_empty_library_returns_zeros():
    empty = build_library(Profile("u", "U", None, {}, []), {}, [], "t")
    s = compute_stats(empty)
    assert s["totals"]["total"] == 0 and s["series"] == [] and s["genres"] == []


def test_genres_series_years_lengths_from_enrichment():
    lib = build()
    meta = {
        "hades": {"genres": ["Roguelike"], "year": 2020},
        "celeste": {"genres": ["Platformer"], "year": 2018},
    }
    hltb = {"hades": {"main": 21.0}, "celeste": {"main": 8.0}}
    s = compute_stats(lib, meta, hltb)
    assert [g["name"] for g in s["genres"]] == ["Platformer", "Roguelike"]
    assert {b["id"]: b["count"] for b in s["lengths"]} == {"short": 1, "medium": 0, "long": 1}
    assert s["years"] == [{"year": 2020, "count": 1}, {"year": 2018, "count": 1}]


def test_hltb_lengths_use_normalized_title_keys():
    p = Profile("u", "U", None, {}, [])
    lib = build_library(
        p,
        {"wishlist": [RawCard("1", "hollow-knight", "Hollow Knight", None, None)]},
        [],
        "t",
    )
    s = compute_stats(lib, {}, {"hollow knight": {"main": 12.0}})
    assert {b["id"]: b["count"] for b in s["lengths"]} == {"short": 0, "medium": 1, "long": 0}
