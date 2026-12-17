from backloggd_games import librarian


def test_fixed_identity_and_data_allowlist():
    assert librarian.PROFILE_ID == "backloggd"
    assert librarian.BOT_TITLE == "Backloggd"
    assert librarian.DATA_FILES == ("config.json", "library.json", "overlay.json", "history.json")


def test_role_text_has_marker_and_memory_fits_default_budget():
    assert librarian.ROLE_MARKER in librarian.SOUL_TEXT
    assert "backloggd_suggest" in librarian.SOUL_TEXT
    joined = librarian.MEMORY_DELIMITER.join(librarian.MEMORY_ENTRIES)
    assert len(joined) <= librarian.DEFAULT_MEMORY_LIMIT
    assert "backloggd_list" in joined and "backloggd_sync" in joined


def test_profile_id_validation():
    assert librarian.is_valid_profile_id("backloggd")
    assert librarian.is_valid_profile_id("default")
    assert not librarian.is_valid_profile_id("default", allow_default=False)
    assert not librarian.is_valid_profile_id("../x")
    assert not librarian.is_valid_profile_id("Backloggd")
    assert not librarian.is_valid_profile_id("hermes")
    assert librarian.normalize_profile_id("  Backloggd ") == "backloggd"
