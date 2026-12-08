import pytest

from backloggd_games.library import LibraryIndex, build_library
from backloggd_games.scraper import Profile, RawCard


def build():
    p = Profile("u", "U", None, {}, [])

    def c(i, s, t, r=None):
        return RawCard(str(i), s, t, r, None)

    return build_library(
        p,
        {
            "completed": [c(1, "hades", "Hades", 9), c(2, "celeste", "Celeste", 10)],
            "playing": [c(3, "stalker", "S.T.A.L.K.E.R. Call of Pripyat", 8)],
            "backlog": [c(4, "doom", "DOOM", None)],
            "wishlist": [c(5, "hollow", "Hollow Knight", 7)],
        },
        [],
        "t",
    )


@pytest.mark.parametrize(
    "section,expected",
    [
        ("all", 5),
        ("completed", 2),
        ("playing", 1),
        ("backlog", 1),
        ("wishlist", 1),
        ("played_only", 0),
        ("favorites", 0),
    ],
)
def test_sections(section, expected):
    items, total = LibraryIndex(build()).query(section=section)
    assert total == expected and len(items) == expected


def test_rating_filter():
    items, _ = LibraryIndex(build()).query(rating=9)
    assert [g.slug for g in items] == ["hades"]


def test_unrated_filter_matches_games_without_a_score():
    items, total = LibraryIndex(build()).query(rating=-1)
    assert [g.slug for g in items] == ["doom"]
    assert total == 1


def test_search_ignores_punctuation():
    items, _ = LibraryIndex(build()).query(q="stalker")
    assert [g.slug for g in items] == ["stalker"]


def test_sort_rating_desc_and_played():
    idx = LibraryIndex(build())
    assert [g.slug for g in idx.query(sort="rating")[0]][:2] == ["celeste", "hades"]
    # No played ranks in this fixture, so "played" falls back to title order.
    assert [g.slug for g in idx.query(sort="played")[0]] == [
        "celeste",
        "doom",
        "hades",
        "hollow",
        "stalker",
    ]


def test_shuffle_is_deterministic_per_seed():
    idx = LibraryIndex(build())
    a = [g.slug for g in idx.query(sort="shuffle", seed=42)[0]]
    b = [g.slug for g in idx.query(sort="shuffle", seed=42)[0]]
    c = [g.slug for g in idx.query(sort="shuffle", seed=7)[0]]
    assert a == b and a != c


def test_pagination_returns_total_and_slice():
    idx = LibraryIndex(build())
    items, total = idx.query(offset=1, limit=2, sort="title")
    assert total == 5 and len(items) == 2
    assert [g.slug for g in items] == ["doom", "hades"]


def test_combined_filters():
    items, _ = LibraryIndex(build()).query(section="backlog", q="doom")
    assert [g.slug for g in items] == ["doom"]
