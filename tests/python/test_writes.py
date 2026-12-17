import json
from pathlib import Path

import pytest

from backloggd_games import writes
from backloggd_games.errors import PluginError
from backloggd_games.library import build_library
from backloggd_games.scraper import Profile, RawCard

FIXTURES = Path(__file__).parent / "fixtures"


def load_json(name):
    return json.loads((FIXTURES / name).read_text(encoding="utf-8"))


def test_status_flags_cover_every_status():
    assert writes.status_flags("playing") == {
        "form": {"is_play": True, "is_playing": True, "is_backlog": False, "is_wishlist": False},
        "statuses": ["playing"],
        "lists": ["playing", "played"],
    }
    assert writes.status_flags("completed") == {
        "form": {"is_play": True, "is_playing": False, "is_backlog": False, "is_wishlist": False},
        "statuses": ["completed"],
        "lists": ["completed", "played"],
    }
    assert writes.status_flags("played")["statuses"] == []
    assert writes.status_flags("played")["lists"] == ["played"]
    assert writes.status_flags("backlog")["form"]["is_backlog"] is True
    assert writes.status_flags("wishlist")["form"]["is_wishlist"] is True
    with pytest.raises(PluginError) as exc:
        writes.status_flags("dropped")
    assert exc.value.code == "validation_error"


def test_normalize_operation_validation_matrix():
    assert writes.normalize_operation("add", {"status": "completed"}) == {
        "operation": "add",
        "params": {"status": "completed"},
    }
    assert writes.normalize_operation("status", {"status": "wishlist"})["params"]["status"] == "wishlist"
    assert writes.normalize_operation("rate", {"rating": 10})["params"]["rating"] == 10
    assert writes.normalize_operation("rate", {"rating": None})["params"]["rating"] is None
    assert writes.normalize_operation("rate", {"rating": ""})["params"]["rating"] is None
    assert writes.normalize_operation("favorite", {"favorite": True})["params"]["favorite"] is True
    assert writes.normalize_operation("remove", {})["params"] == {}
    for op, fields in [
        ("rate", {"rating": 0}),
        ("rate", {"rating": 11}),
        ("rate", {"rating": True}),
        ("favorite", {"favorite": "yes"}),
        ("status", {"status": "nope"}),
        ("fields", {}),
        ("fields", {"unknown": "x"}),
        ("", {}),
        ("bogus", {}),
    ]:
        with pytest.raises(PluginError) as exc:
            writes.normalize_operation(op, fields)
        assert exc.value.code == "validation_error"


def test_normalize_operation_fields():
    result = writes.normalize_operation(
        "fields",
        {
            "review": "Nice",
            "reviewSpoilers": True,
            "startDate": "2026-01-01",
            "finishDate": "",
            "platform": 6,
            "hours": 12,
            "minutes": 30,
        },
    )
    assert result["params"] == {
        "review": "Nice",
        "reviewSpoilers": True,
        "startDate": "2026-01-01",
        "finishDate": "",
        "platform": 6,
        "hours": 12,
        "minutes": 30,
    }
    with pytest.raises(PluginError):
        writes.normalize_operation("fields", {"startDate": "01/02/2026"})
    with pytest.raises(PluginError):
        writes.normalize_operation("fields", {"minutes": 60})
    with pytest.raises(PluginError):
        writes.normalize_operation("fields", {"hours": True})


def test_parse_log_edit_fixture_and_empty():
    parsed = writes.parse_log_edit(load_json("log_edit.json"))
    assert parsed["exists"] is True
    assert parsed["log_id"] == 9001
    assert parsed["playthrough_id"] == 7001
    assert parsed["playthrough_ids"] == [7001]
    assert parsed["status"] == "completed"
    assert parsed["flags"] == {
        "is_play": True,
        "is_playing": False,
        "is_backlog": False,
        "is_wishlist": False,
    }
    assert parsed["game_liked"] is True
    assert parsed["playthrough"]["rating"] == 9
    assert parsed["playthrough"]["review"] == "Great"
    assert parsed["playthrough"]["platform"] == 6
    assert parsed["play_dates"][0]["range_start_date"] == "2026-01-01"
    empty = writes.parse_log_edit({"game_log": {}, "playthroughs": []})
    assert empty["exists"] is False
    assert empty["log_id"] is None
    assert empty["playthrough_id"] is None
    assert empty["playthrough_ids"] == []
    with pytest.raises(PluginError) as exc:
        writes.parse_log_edit([])
    assert exc.value.code == "write_failed"


def test_build_log_form_preserves_fields_and_changes_status():
    current = writes.parse_log_edit(load_json("log_edit.json"))
    form = writes.build_log_form(current, "101", "status", {"status": "playing"})
    assert form["game_id"] == "101"
    assert form["modal_type"] == "full"
    assert form["log[id]"] == "9001"
    assert form["log[status]"] == "playing"
    assert form["log[is_play]"] == "true"
    assert form["log[is_playing]"] == "true"
    assert form["log[is_backlog]"] == "false"
    assert form["log[is_wishlist]"] == "false"
    assert form["log[game_liked]"] == "true"
    assert form["playthroughs[0][id]"] == "7001"
    assert form["playthroughs[0][rating]"] == "9"
    assert form["playthroughs[0][review]"] == "Great"
    assert form["playthroughs[0][platform]"] == "6"
    assert form["dates[-1][0][id]"] == "5"
    assert form["dates[-1][0][range_start_date]"] == "2026-01-01"
    assert form["dates[-1][0][edited]"] == "true"


def test_build_log_form_other_operations_preserve_status():
    current = writes.parse_log_edit(load_json("log_edit.json"))
    rated = writes.build_log_form(current, "101", "rate", {"rating": 10})
    assert rated["playthroughs[0][rating]"] == "10"
    assert rated["log[is_play]"] == "true" and rated["log[status]"] == "completed"
    cleared = writes.build_log_form(current, "101", "rate", {"rating": None})
    assert cleared["playthroughs[0][rating]"] == ""
    fav = writes.build_log_form(current, "101", "favorite", {"favorite": False})
    assert fav["log[game_liked]"] == "false"
    fields = writes.build_log_form(
        current,
        "101",
        "fields",
        {"review": "Updated", "startDate": "2026-03-01", "platform": 3},
    )
    assert fields["playthroughs[0][review]"] == "Updated"
    assert fields["playthroughs[0][start_date]"] == "2026-03-01"
    assert fields["playthroughs[0][platform]"] == "3"
    assert fields["playthroughs[0][rating]"] == "9"
    assert fields["log[status]"] == "completed"


def test_build_log_form_add_without_existing_log():
    empty = writes.parse_log_edit({"game_log": {}, "playthroughs": []})
    form = writes.build_log_form(empty, "101", "add", {"status": "backlog"})
    assert form["playthroughs[0][id]"] == "-1"
    assert form["log[is_backlog]"] == "true"
    assert form["log[is_play]"] == "false"
    with pytest.raises(PluginError):
        writes.build_log_form(empty, "101", "remove", {})


def test_build_log_form_preserves_unknown_fields_and_extra_playthroughs():
    payload = {
        "game_log": {
            "id": 9001,
            "status": "completed",
            "is_play": True,
            "is_playing": False,
            "is_backlog": False,
            "is_wishlist": False,
            "game_liked": True,
            "override_cover_id": 77,
            "custom_log": "keep",
        },
        "playthroughs": [
            {
                "id": 7001,
                "title": "Log",
                "rating": 9,
                "is_master": True,
                "edition_id": 9,
                "storefront_id": 4,
                "custom_pt": "x",
                "play_dates": [
                    {
                        "id": 5,
                        "range_start_date": "2026-01-01",
                        "extra_date": "y",
                    }
                ],
            },
            {"id": 7002, "title": "Replay", "rating": 8, "is_replay": True, "custom_pt2": "z"},
        ],
    }
    parsed = writes.parse_log_edit(payload)
    form = writes.build_log_form(parsed, "101", "rate", {"rating": 10})
    assert form["log[override_cover_id]"] == "77"
    assert form["log[custom_log]"] == "keep"
    assert form["playthroughs[0][rating]"] == "10"
    assert form["playthroughs[0][is_master]"] == "true"
    assert form["playthroughs[0][edition_id]"] == "9"
    assert form["playthroughs[0][storefront_id]"] == "4"
    assert form["playthroughs[0][custom_pt]"] == "x"
    assert form["playthroughs[1][id]"] == "7002"
    assert form["playthroughs[1][rating]"] == "8"
    assert form["playthroughs[1][is_replay]"] == "true"
    assert form["playthroughs[1][custom_pt2]"] == "z"
    assert form["dates[-1][0][extra_date]"] == "y"


def test_parse_autocomplete_candidates():
    candidates = writes.parse_autocomplete(load_json("autocomplete.json"))
    assert candidates == [
        {"id": "101", "slug": "hades", "title": "Hades"},
        {"id": "102", "slug": "hades-ii", "title": "Hades II"},
    ]
    payload = {
        "suggestions": [
            {"data": {"id": 101, "slug": "hades", "title": "Hades"}},
            {"data": {"id": 101, "slug": "hades", "title": "Hades"}},
        ]
    }
    assert len(writes.parse_autocomplete(payload)) == 1


def test_patch_local_game_status_rate_favorite_add_remove():
    library = build_library(
        Profile("u", "U", None, {}, []),
        {
            "played": [RawCard("1", "hades", "Hades", 9, None)],
            "completed": [RawCard("1", "hades", "Hades", 9, None)],
        },
        [],
        "t",
    )
    game = {"id": "1", "slug": "hades", "title": "Hades"}
    updated = writes.patch_local_game(library, game, "status", {"status": "backlog"})
    assert updated.statuses == []
    assert "backlog" in updated.lists and "completed" not in updated.lists
    writes.patch_local_game(library, game, "rate", {"rating": 10})
    assert library.games["hades"].rating == 10
    writes.patch_local_game(library, game, "favorite", {"favorite": True})
    assert library.games["hades"].favorite is True
    assert "hades" in library.favorites
    writes.patch_local_game(library, game, "favorite", {"favorite": False})
    assert library.games["hades"].favorite is False
    assert "hades" not in library.favorites
    writes.patch_local_game(library, game, "fields", {"review": "x"})
    assert library.games["hades"].rating == 10
    new_game = {"id": "2", "slug": "celeste", "title": "Celeste"}
    created = writes.patch_local_game(library, new_game, "add", {"status": "wishlist"})
    assert created.slug == "celeste"
    assert created.url == "https://backloggd.com/games/celeste/"
    assert "wishlist" in created.lists
    writes.patch_local_game(library, new_game, "remove", {})
    assert "celeste" not in library.games


from backloggd_games.http import Response
from backloggd_games.writes import BackloggdWriter


def resp(status, text="", headers=None, url="https://backloggd.com/"):
    return Response(status, url, text, headers or {})


class FakeAuth:
    def __init__(self, client, user_id=4242, username="NemoKing"):
        self._client = client
        self.session = {
            "user_id": user_id,
            "username": username,
            "csrf_token": "csrf-test-token",
        }
        self.refresh_count = 0

    def require_session(self):
        return dict(self.session)

    def client(self):
        return self._client

    def refresh_csrf(self):
        self.refresh_count += 1
        self.session["csrf_token"] = "csrf-new-token"
        return "csrf-new-token"

    def user_id(self):
        return self.session["user_id"]

    def username(self):
        return self.session["username"]


class ScriptedClient:
    def __init__(self, get=None, post=None, delete=None):
        self.get_fn = get
        self.post_fn = post
        self.delete_fn = delete
        self.calls = []

    def get(self, url, headers=None):
        self.calls.append(("GET", url, headers))
        if callable(self.get_fn):
            return self.get_fn(url, headers)
        if isinstance(self.get_fn, list):
            return self.get_fn.pop(0)
        return resp(404, "{}")

    def post(self, url, data=None, headers=None):
        self.calls.append(("POST", url, data, headers))
        if callable(self.post_fn):
            return self.post_fn(url, data, headers)
        if isinstance(self.post_fn, list):
            return self.post_fn.pop(0)
        return resp(200, "{}")

    def delete(self, url, headers=None):
        self.calls.append(("DELETE", url, headers))
        if callable(self.delete_fn):
            return self.delete_fn(url, headers)
        if isinstance(self.delete_fn, list):
            return self.delete_fn.pop(0)
        return resp(200, "{}")


GAME = {"id": "101", "slug": "hades", "title": "Hades"}


def test_writer_current_log_and_errors():
    log_text = json.dumps(load_json("log_edit.json"))
    client = ScriptedClient(get=lambda url, headers: resp(200, log_text))
    writer = BackloggdWriter(FakeAuth(client))
    parsed = writer.current_log("101")
    assert parsed["exists"] is True and parsed["playthrough_id"] == 7001
    assert client.calls[0][1] == "https://backloggd.com/log/edit/101"
    assert client.calls[0][2]["x-requested-with"] == "XMLHttpRequest"
    for status, code in ((401, "auth_expired"), (500, "write_failed")):
        client = ScriptedClient(get=lambda url, headers, s=status: resp(s, "{}"))
        with pytest.raises(PluginError) as exc:
            BackloggdWriter(FakeAuth(client)).current_log("101")
        assert exc.value.code == code
    client = ScriptedClient(get=lambda url, headers: resp(200, "not-json"))
    with pytest.raises(PluginError) as exc:
        BackloggdWriter(FakeAuth(client)).current_log("101")
    assert exc.value.code == "write_failed"


def test_writer_resolve_game_autocomplete_and_ambiguity():
    auto = json.dumps(load_json("autocomplete.json"))
    client = ScriptedClient(get=lambda url, headers: resp(200, auto))
    writer = BackloggdWriter(FakeAuth(client))
    assert writer.resolve_game("Hades") == {"id": "101", "slug": "hades", "title": "Hades"}
    assert writer.resolve_game("Hades II")["id"] == "102"
    client = ScriptedClient(get=lambda url, headers: resp(200, auto))
    writer = BackloggdWriter(FakeAuth(client))
    with pytest.raises(PluginError) as exc:
        writer.resolve_game("Hade")
    assert exc.value.code == "game_ambiguous"
    assert [item["id"] for item in exc.value.params["candidates"]] == ["101", "102"]
    explicit = writer.resolve_game("", game_id="555", slug="hades")
    assert explicit["id"] == "555"
    empty = ScriptedClient(get=lambda url, headers: resp(200, '{"suggestions": []}'))
    with pytest.raises(PluginError) as exc:
        BackloggdWriter(FakeAuth(empty)).resolve_game("Nothing")
    assert exc.value.code == "game_not_found"


def test_writer_apply_status_posts_full_form_and_preserves_fields():
    log_text = json.dumps(load_json("log_edit.json"))
    post_calls = []

    def post(url, data, headers):
        post_calls.append((url, data, headers))
        return resp(200, "{}")

    client = ScriptedClient(get=lambda url, headers: resp(200, log_text), post=post)
    result = BackloggdWriter(FakeAuth(client)).apply("status", {"status": "playing"}, GAME)
    assert result["applied"] is True
    assert result["log"]["status"] == "completed"
    url, form, headers = post_calls[0]
    assert url == "https://backloggd.com/api/user/4242/log/101"
    assert headers["x-csrf-token"] == "csrf-test-token"
    assert headers["x-requested-with"] == "XMLHttpRequest"
    assert form["log[is_play]"] == "true"
    assert form["log[is_playing]"] == "true"
    assert form["log[is_backlog]"] == "false"
    assert form["log[is_wishlist]"] == "false"
    assert form["playthroughs[0][id]"] == "7001"
    assert form["playthroughs[0][rating]"] == "9"
    assert form["dates[-1][0][range_start_date]"] == "2026-01-01"


def test_writer_apply_rate_fields_favorite_and_missing_log():
    log_text = json.dumps(load_json("log_edit.json"))
    posts = []

    def post(url, data, headers):
        posts.append(data)
        return resp(200, "{}")

    client = ScriptedClient(get=lambda url, headers: resp(200, log_text), post=post)
    writer = BackloggdWriter(FakeAuth(client))
    writer.apply("rate", {"rating": 10}, GAME)
    assert posts[-1]["playthroughs[0][rating]"] == "10"
    assert posts[-1]["log[is_play]"] == "true"
    writer.apply("fields", {"review": "Nice"}, GAME)
    assert posts[-1]["playthroughs[0][review]"] == "Nice"
    assert posts[-1]["playthroughs[0][rating]"] == "9"
    writer.apply("favorite", {"favorite": False}, GAME)
    assert posts[-1]["log[game_liked]"] == "false"

    empty_text = json.dumps({"game_log": {}, "playthroughs": []})
    empty = ScriptedClient(
        get=lambda url, headers: resp(200, empty_text), post=lambda u, d, h: resp(200, "{}")
    )
    writer = BackloggdWriter(FakeAuth(empty))
    for operation, params in (
        ("rate", {"rating": 5}),
        ("favorite", {"favorite": True}),
        ("fields", {"review": "x"}),
    ):
        with pytest.raises(PluginError) as exc:
            writer.apply(operation, params, GAME)
        assert exc.value.code == "log_missing"
    writer.apply("add", {"status": "backlog"}, GAME)
    post_data = next(call for call in empty.calls if call[0] == "POST")[2]
    assert post_data["playthroughs[0][id]"] == "-1"
    assert post_data["log[is_backlog]"] == "true"
    assert post_data["log[is_wishlist]"] == "false"


def test_writer_refreshes_csrf_once_on_401_or_422():
    log_text = json.dumps(load_json("log_edit.json"))

    for status, code in ((401, "auth_expired"), (422, "write_failed")):
        responses = [resp(status, "{}"), resp(status, "{}")]

        def post(url, data, headers, queue=responses):
            return queue.pop(0)

        client = ScriptedClient(get=lambda url, headers: resp(200, log_text), post=post)
        auth = FakeAuth(client)
        writer = BackloggdWriter(auth)
        with pytest.raises(PluginError) as exc:
            writer.apply("rate", {"rating": 8}, GAME)
        assert exc.value.code == code
        assert auth.refresh_count == 1
        posts = [call for call in client.calls if call[0] == "POST"]
        assert len(posts) == 2

    responses = [resp(422, "{}"), resp(200, "{}")]
    client = ScriptedClient(
        get=lambda url, headers: resp(200, log_text),
        post=lambda url, data, headers: responses.pop(0),
    )
    auth = FakeAuth(client)
    BackloggdWriter(auth).apply("rate", {"rating": 8}, GAME)
    assert auth.refresh_count == 1
    posts = [call for call in client.calls if call[0] == "POST"]
    assert posts[1][3]["x-csrf-token"] == "csrf-new-token"


def test_writer_remove_deletes_each_playthrough():
    payload = load_json("log_edit.json")
    payload["playthroughs"].append({"id": 7002, "title": "Replay"})
    log_text = json.dumps(payload)
    empty_text = json.dumps({"game_log": {}, "playthroughs": []})
    gets = [resp(200, log_text), resp(200, empty_text)]
    client = ScriptedClient(
        get=lambda url, headers: gets.pop(0),
        delete=lambda url, headers: resp(200, "{}"),
    )
    result = BackloggdWriter(FakeAuth(client)).apply("remove", {}, GAME)
    assert result["removed"] is True
    deletes = [call[1] for call in client.calls if call[0] == "DELETE"]
    assert deletes == [
        "https://backloggd.com/playthrough/7001",
        "https://backloggd.com/playthrough/7002",
    ]
    empty = ScriptedClient(get=lambda url, headers: resp(200, empty_text))
    with pytest.raises(PluginError) as exc:
        BackloggdWriter(FakeAuth(empty)).apply("remove", {}, GAME)
    assert exc.value.code == "log_missing"


def test_writer_ambiguous_network_failure_reads_back_once():
    log_text = json.dumps(load_json("log_edit.json"))
    playing = load_json("log_edit.json")
    playing["game_log"]["status"] = "playing"
    playing["game_log"]["is_playing"] = True
    playing_text = json.dumps(playing)
    posts = []

    def failing_post(url, data, headers):
        posts.append(data)
        raise PluginError("network_error", status=502)

    gets = [resp(200, log_text), resp(200, playing_text)]
    client = ScriptedClient(get=lambda url, headers: gets.pop(0), post=failing_post)
    result = BackloggdWriter(FakeAuth(client)).apply("status", {"status": "playing"}, GAME)
    assert result["applied"] is True
    assert len(posts) == 1

    gets = [resp(200, log_text), resp(200, log_text)]
    client = ScriptedClient(get=lambda url, headers: gets.pop(0), post=failing_post)
    with pytest.raises(PluginError) as exc:
        BackloggdWriter(FakeAuth(client)).apply("status", {"status": "playing"}, GAME)
    assert exc.value.code == "write_unconfirmed"
    assert len([c for c in client.calls if c[0] == "POST"]) == 1


def test_writer_ambiguous_readback_failure_is_unconfirmed():
    log_text = json.dumps(load_json("log_edit.json"))

    def failing_post(url, data, headers):
        raise PluginError("network_error", status=502)

    gets = [resp(200, log_text), resp(500, "{}")]
    client = ScriptedClient(get=lambda url, headers: gets.pop(0), post=failing_post)
    with pytest.raises(PluginError) as exc:
        BackloggdWriter(FakeAuth(client)).apply("rate", {"rating": 8}, GAME)
    assert exc.value.code == "write_unconfirmed"

    gets = [resp(200, log_text), resp(503, "{}")]

    def failing_delete(url, headers):
        raise PluginError("network_error", status=502)

    client = ScriptedClient(
        get=lambda url, headers: gets.pop(0),
        delete=failing_delete,
    )
    with pytest.raises(PluginError) as exc:
        BackloggdWriter(FakeAuth(client)).apply("remove", {}, GAME)
    assert exc.value.code == "write_unconfirmed"


def test_writer_maps_rate_limit_and_server_error():
    log_text = json.dumps(load_json("log_edit.json"))
    client = ScriptedClient(
        get=lambda url, headers: resp(200, log_text), post=lambda u, d, h: resp(429, "{}")
    )
    with pytest.raises(PluginError) as exc:
        BackloggdWriter(FakeAuth(client)).apply("rate", {"rating": 5}, GAME)
    assert exc.value.code == "rate_limited"

    gets = [resp(200, log_text), resp(200, log_text)]
    client = ScriptedClient(get=lambda url, headers: gets.pop(0), post=lambda u, d, h: resp(500, "{}"))
    with pytest.raises(PluginError) as exc:
        BackloggdWriter(FakeAuth(client)).apply("rate", {"rating": 5}, GAME)
    assert exc.value.code == "write_unconfirmed"


def test_writer_maps_sign_in_page_to_auth_expired():
    signin = '<html><a href="/users/sign_in">Sign in</a></html>'
    client = ScriptedClient(get=lambda url, headers: resp(200, signin))
    with pytest.raises(PluginError) as exc:
        BackloggdWriter(FakeAuth(client)).current_log("101")
    assert exc.value.code == "auth_expired"


def test_writer_returns_success_when_post_success_refresh_fails():
    log_text = json.dumps(load_json("log_edit.json"))
    gets = [resp(200, log_text), resp(500, "{}")]
    client = ScriptedClient(
        get=lambda url, headers: gets.pop(0),
        post=lambda url, data, headers: resp(200, "{}"),
    )
    result = BackloggdWriter(FakeAuth(client)).apply("rate", {"rating": 8}, GAME)
    assert result["applied"] is True and result["log"] is None


def test_writer_rejects_path_traversal_ids_and_slugs():
    client = ScriptedClient(get=lambda url, headers: resp(200, "{}"))
    writer = BackloggdWriter(FakeAuth(client))
    with pytest.raises(PluginError) as exc:
        writer.resolve_game("", game_id="../users")
    assert exc.value.code == "validation_error"
    with pytest.raises(PluginError) as exc:
        writer.resolve_game("", slug="../users")
    assert exc.value.code == "validation_error"
