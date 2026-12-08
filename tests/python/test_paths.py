from backloggd_games import paths


def test_data_dir_follows_hermes_home(monkeypatch, tmp_path):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    assert paths.data_dir() == tmp_path / "plugin-data" / "hermes-backloggd"


def test_legacy_dir_is_the_old_workspace_cache(monkeypatch, tmp_path):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    assert paths.legacy_dir() == tmp_path / "workspace" / "backloggd"


def test_file_paths_live_in_the_data_dir(monkeypatch, tmp_path):
    monkeypatch.setenv("HERMES_HOME", str(tmp_path))
    root = tmp_path / "plugin-data" / "hermes-backloggd"
    assert paths.config_path() == root / "config.json"
    assert paths.library_path() == root / "library.json"
    assert paths.state_path() == root / "state.json"
    assert paths.meta_cache_path() == root / "meta_cache.json"
    assert paths.steam_cache_path() == root / "steam_cache.json"
    assert paths.hltb_cache_path() == root / "hltb_cache.json"
    assert paths.cookie_path() == root / "cookies.txt"
