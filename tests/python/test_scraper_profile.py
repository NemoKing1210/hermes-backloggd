import pathlib

import pytest

from backloggd_games.errors import PluginError
from backloggd_games.scraper import parse_profile, parse_profile_input, profile_url

FIX = pathlib.Path(__file__).parent / "fixtures"


@pytest.mark.parametrize(
    "value,expected",
    [
        ("NemoKing", "NemoKing"),
        ("@NemoKing", "NemoKing"),
        ("https://backloggd.com/u/NemoKing/", "NemoKing"),
        ("backloggd.com/u/NemoKing", "NemoKing"),
        ("https://backloggd.com/u/NemoKing/games/played/", "NemoKing"),
    ],
)
def test_parse_profile_input(value, expected):
    assert parse_profile_input(value) == expected


@pytest.mark.parametrize(
    "bad",
    ["", "  ", "a/b", "user name", "https://evil.test/u/x", "https://backloggd.com/games/x/"],
)
def test_parse_profile_input_rejects(bad):
    with pytest.raises(PluginError) as e:
        parse_profile_input(bad)
    assert e.value.code == "invalid_username"


def test_profile_url():
    assert profile_url("NemoKing") == "https://backloggd.com/u/NemoKing/"


def test_parse_profile():
    p = parse_profile((FIX / "profile.html").read_text(encoding="utf-8"), "someone")
    assert p.display_name == "Someone"
    assert p.avatar and p.avatar.startswith("https://")
    assert p.counts["played"] == 412
    assert [c.slug for c in p.favorites] == ["hades", "celeste"]


def test_empty_profile_parses_without_favorites():
    p = parse_profile((FIX / "profile_empty.html").read_text(encoding="utf-8"), "nobody")
    assert p.favorites == []
    assert p.counts.get("played", 0) == 0


def test_parse_live_profile_markup():
    p = parse_profile((FIX / "profile_live.html").read_text(encoding="utf-8"), "Chris_Lee")
    assert p.display_name == "Chris Lee"
    assert p.avatar == "https://backloggd-s3.b-cdn.net/a2den58n78fbafmo52buy1hcqxi3"
    assert p.counts["played"] == 312
    assert p.counts["total"] == 312
    assert p.counts["backlog"] == 19
    assert "2026" not in " ".join(p.counts)
    assert [c.slug for c in p.favorites] == ["elden-ring"]
    assert p.favorites[0].rating == 9
