import json

from backloggd_games import config


def test_defaults_are_complete():
    c = config.normalize_config({})
    assert c["version"] == 4
    assert c["account"]["username"] == ""
    assert c["appearance"]["pageSize"] == 48
    assert c["appearance"]["coverRatio"] == "poster"
    assert c["appearance"]["defaultSection"] == "all"
    assert c["appearance"]["showSectionCounts"] is True
    assert c["appearance"]["hideEmptySections"] is False
    assert c["cards"] == {
        "title": True,
        "rating": True,
        "favorite": True,
        "status": True,
        "community": True,
    }
    assert c["blocks"]["details"] == {key: True for key in config.BLOCK_DETAIL_KEYS}
    assert c["series"] == {"limit": 0}
    assert c["stats"] == {
        "hidden": [],
        "topCount": 6,
        "genreCount": 12,
        "yearCount": 12,
        "seriesCount": 12,
    }
    assert c["similar"] == {"limit": 8, "minScore": 10}
    assert c["suggest"] == {"source": "both", "limit": 5}
    assert c["prices"] == {
        "showNative": True,
        "storeRegion": "auto",
        "storeLanguage": "auto",
        "convert": False,
        "currency": "USD",
    }
    assert c["data"]["maxPages"] == 20
    assert c["blocks"]["chatButton"] is True
    assert c["blocks"]["personal"] is True
    assert c["notifications"]["enabled"] is False
    assert c["notifications"]["time"] == "09:00"
    assert c["notifications"]["schedule"] == "weekly"
    assert c["notifications"]["target"] == "telegram"


def test_writes_confirmation_defaults_off_and_rejects_non_bool():
    c = config.normalize_config({})
    assert c["writes"] == {"confirmBots": False}
    assert config.normalize_config({"writes": {"confirmBots": "yes"}})["writes"]["confirmBots"] is False
    assert config.normalize_config({"writes": {"confirmBots": True}})["writes"]["confirmBots"] is True


def test_page_size_accepts_new_sizes_and_rejects_others():
    assert config.normalize_config({"appearance": {"pageSize": 12}})["appearance"]["pageSize"] == 12
    assert config.normalize_config({"appearance": {"pageSize": 120}})["appearance"]["pageSize"] == 120
    assert config.normalize_config({"appearance": {"pageSize": 7}})["appearance"]["pageSize"] == 48


def test_cover_ratio_and_default_section_fall_back():
    c = config.normalize_config({"appearance": {"coverRatio": "panorama", "defaultSection": "nope"}})
    assert c["appearance"]["coverRatio"] == "poster"
    assert c["appearance"]["defaultSection"] == "all"


def test_default_section_cannot_open_hidden():
    c = config.normalize_config(
        {"appearance": {"defaultSection": "playing", "sections": {"hidden": ["playing"]}}}
    )
    assert c["appearance"]["defaultSection"] == "all"


def test_card_flags_default_on_and_ignore_non_bools():
    c = config.normalize_config({"cards": {"title": False, "rating": "no"}})
    assert c["cards"]["title"] is False
    assert c["cards"]["rating"] is True


def test_stats_hidden_filters_and_counts_clamp():
    c = config.normalize_config(
        {
            "stats": {
                "hidden": ["top", "nope", "top"],
                "topCount": 99,
                "genreCount": 0,
                "yearCount": 99,
                "seriesCount": -4,
            }
        }
    )
    assert c["stats"]["hidden"] == ["top"]
    assert c["stats"]["topCount"] == 10
    assert c["stats"]["genreCount"] == 1
    assert c["stats"]["yearCount"] == 24
    assert c["stats"]["seriesCount"] == 1


def test_series_limit_clamps():
    assert config.normalize_config({"series": {"limit": -5}})["series"]["limit"] == 0
    assert config.normalize_config({"series": {"limit": 99}})["series"]["limit"] == 50


def test_block_details_partial_patch_keeps_siblings(tmp_path):
    p = tmp_path / "config.json"
    config.save_config({"blocks": {"details": {"steamTags": False}}}, p)
    config.save_config({"blocks": {"details": {"metaGenres": False}}}, p)
    details = config.load_config(p)["blocks"]["details"]
    assert details["steamTags"] is False
    assert details["metaGenres"] is False
    assert details["steamReviews"] is True


def test_unknown_keys_are_dropped_and_missing_ones_filled():
    c = config.normalize_config({"evil": 1, "appearance": {"gap": 20}})
    assert "evil" not in c
    assert c["appearance"]["gap"] == 20
    assert c["appearance"]["cardWidth"] == 160


def test_out_of_range_values_are_clamped():
    c = config.normalize_config(
        {
            "appearance": {"cardWidth": 9999, "gap": -3, "pageSize": 7},
            "similar": {"limit": 500, "minScore": -1},
            "data": {"maxPages": 0, "requestDelayMs": 999999},
        }
    )
    assert c["appearance"]["cardWidth"] == 240
    assert c["appearance"]["gap"] == 0
    assert c["appearance"]["pageSize"] == 48
    assert c["similar"] == {"limit": 24, "minScore": 0}
    assert c["data"]["maxPages"] == 1
    assert c["data"]["requestDelayMs"] == 5000


def test_enums_fall_back_to_defaults():
    c = config.normalize_config(
        {
            "appearance": {"defaultView": "mosaic", "defaultSort": "nope"},
            "suggest": {"source": "everything"},
            "prices": {"currency": "rub", "storeRegion": "RU"},
        }
    )
    assert c["appearance"]["defaultView"] == "grid"
    assert c["appearance"]["defaultSort"] == "played"
    assert c["suggest"]["source"] == "both"
    assert c["prices"]["currency"] == "RUB"
    assert c["prices"]["storeRegion"] == "ru"


def test_sections_filter_unknown_ids():
    c = config.normalize_config(
        {"appearance": {"sections": {"hidden": ["steam", "playing", "playing"], "order": ["x", "all"]}}}
    )
    assert c["appearance"]["sections"]["hidden"] == ["playing"]
    assert c["appearance"]["sections"]["order"] == ["all"]


def test_corrupt_file_falls_back_to_defaults(tmp_path):
    p = tmp_path / "config.json"
    p.write_text("{nope", encoding="utf-8")
    assert config.load_config(p) == config.DEFAULT_CONFIG


def test_save_merges_without_dropping_other_keys(tmp_path):
    p = tmp_path / "config.json"
    config.save_config({"account": {"username": "someone"}}, p)
    config.save_config({"appearance": {"gap": 4}}, p)
    saved = json.loads(p.read_text())
    assert saved["account"]["username"] == "someone"
    assert saved["appearance"]["gap"] == 4


def test_nested_sections_patch_keeps_siblings(tmp_path):
    p = tmp_path / "config.json"
    config.save_config({"appearance": {"sections": {"hidden": ["playing"]}}}, p)
    config.save_config({"appearance": {"sections": {"order": ["all", "playing"]}}}, p)
    c = config.load_config(p)
    assert c["appearance"]["sections"] == {"hidden": ["playing"], "order": ["all", "playing"]}


def test_presets():
    assert config.preset_values("compact") == {
        "cardWidth": 120,
        "gap": 8,
        "cardRadius": 6,
        "coverRadius": 3,
        "pageSize": 72,
    }
    assert config.preset_values("custom") is None


def test_v1_config_migrates_and_keeps_its_values(tmp_path):
    p = tmp_path / "config.json"
    p.write_text(
        json.dumps(
            {
                "version": 1,
                "account": {"username": "someone", "display_name": "Someone"},
                "appearance": {"preset": "compact", "pageSize": 24, "defaultSort": "title"},
                "blocks": {
                    "backloggd": True,
                    "hltb": False,
                    "steam": True,
                    "screenshots": True,
                    "metacritic": True,
                    "similar": True,
                    "series": True,
                },
            }
        ),
        encoding="utf-8",
    )
    c = config.load_config(p)
    assert c["version"] == 4
    # v1 values survive the migration.
    assert c["account"]["username"] == "someone"
    assert c["account"]["display_name"] == "Someone"
    assert c["appearance"]["preset"] == "compact"
    assert c["appearance"]["pageSize"] == 24
    assert c["appearance"]["defaultSort"] == "title"
    assert c["blocks"]["hltb"] is False
    assert c["blocks"]["chatButton"] is True  # a new block defaults on.
    # Groups added after v1 appear with their defaults.
    assert c["cards"] == config.DEFAULT_CONFIG["cards"]
    assert c["series"] == config.DEFAULT_CONFIG["series"]
    assert c["stats"] == config.DEFAULT_CONFIG["stats"]


def test_librarian_config_defaults_and_normalization():
    assert config.normalize_config({})["librarian"] == {"profile": ""}
    assert (
        config.normalize_config({"librarian": {"profile": "backloggd"}})["librarian"]["profile"]
        == "backloggd"
    )
    assert config.normalize_config({"librarian": {"profile": "../bad"}})["librarian"]["profile"] == ""
