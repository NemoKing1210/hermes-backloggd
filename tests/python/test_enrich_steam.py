from datetime import UTC, datetime

import pytest

from backloggd_games.enrich.steam import SteamEnricher, resolve_store_region
from backloggd_games.http import Response


@pytest.mark.parametrize(
    "locale,region",
    [("ru", "ru"), ("pt-BR", "br"), ("ja", "jp"), ("ko", "kr"), ("uk", "ua"), ("es", "es"), ("xx", "us")],
)
def test_resolve_store_region_auto(locale, region):
    assert resolve_store_region({"prices": {"storeRegion": "auto"}}, locale) == region


def test_explicit_region_wins():
    assert resolve_store_region({"prices": {"storeRegion": "de"}}, "ru") == "de"


def test_cached_tags_never_touch_the_network(tmp_path):
    class Client:
        def get(self, url, headers=None):
            raise AssertionError(f"network used for {url}")

    e = SteamEnricher(tmp_path, client_factory=lambda: Client())
    assert e.cached_tags("Hades") is None
    now = datetime.now(UTC).isoformat()

    def entry(kind, data):
        return {"v": 1, "at": now, "kind": kind, "data": data}

    e.store.write(
        {
            "search:hades": entry("search", {"appid": 1145360, "name": "Hades", "match": 1.0}),
            "tags:1145360": entry("tags", {"tags": ["Action", "Roguelike"]}),
        }
    )
    assert e.cached_tags("Hades") == ["Action", "Roguelike"]
    assert e.cached_tags("Hades II") is None


def test_appdetails_parse_and_cache(tmp_path):
    calls = []

    class Client:
        def get(self, url, headers=None):
            calls.append(url)
            if "storesearch" in url:
                return Response(200, url, '{"items":[{"id":1145360,"name":"Hades"}]}', {})
            if "appdetails" in url:
                return Response(
                    200,
                    url,
                    '{"1145360":{"success":true,"data":{'
                    '"name":"Hades","is_free":false,"price_overview":{"final":999,"currency":"EUR",'
                    '"discount_percent":40},"genres":[{"description":"Action"}],'
                    '"release_date":{"date":"Sep 17, 2020"},"developers":["Supergiant Games"],'
                    '"screenshots":[{"path_thumbnail":"https://x/t.jpg","path_full":"https://x/f.jpg"}],'
                    '"short_description":"Defy the god of the dead."}}}',
                    {},
                )
            return Response(200, url, "{}", {})

    e = SteamEnricher(tmp_path, client_factory=lambda: Client())
    g = e.game("Hades", region="de", language="de")
    assert g["appid"] == 1145360 and g["price"] == 9.99 and g["currency"] == "EUR"
    assert g["discount"] == 40 and g["genres"] == ["Action"]
    n = len(calls)
    e.game("Hades", region="de", language="de")
    assert len(calls) == n


def test_search_prefers_the_exact_title(tmp_path):
    class Client:
        def get(self, url, headers=None):
            return Response(
                200,
                url,
                '{"items":[{"id":1145350,"name":"Hades II"},{"id":1145360,"name":"Hades"}]}',
                {},
            )

    e = SteamEnricher(tmp_path, client_factory=lambda: Client())
    assert e.resolve_appid("Hades") == 1145360


def test_search_rejects_a_different_game_with_the_same_words(tmp_path):
    class Client:
        def get(self, url, headers=None):
            return Response(200, url, '{"items":[{"id":1145350,"name":"Hades II"}]}', {})

    e = SteamEnricher(tmp_path, client_factory=lambda: Client())
    assert e.resolve_appid("Hades") is None


def test_reviews_fall_back_to_steamspy_counts(tmp_path):
    class Client:
        def get(self, url, headers=None):
            if "storesearch" in url:
                return Response(200, url, '{"items":[{"id":1145360,"name":"Hades"}]}', {})
            if "steamspy.com" in url:
                return Response(
                    200,
                    url,
                    '{"positive":120,"negative":10,"owners":"1 .. 2","average_forever":600}',
                    {},
                )
            if "appdetails" in url:
                return Response(
                    200,
                    url,
                    '{"1145360":{"success":true,"data":{"name":"Hades","is_free":false}}}',
                    {},
                )
            return Response(200, url, "{}", {})

    e = SteamEnricher(tmp_path, client_factory=lambda: Client())
    g = e.game("Hades", region="us", language="en")
    assert g["reviews"]["total_positive"] == 120
    assert g["reviews"]["total_reviews"] == 130


def test_reviews_prefer_the_store_api(tmp_path):
    class Client:
        def get(self, url, headers=None):
            if "storesearch" in url:
                return Response(200, url, '{"items":[{"id":1145360,"name":"Hades"}]}', {})
            if "appdetails" in url:
                return Response(
                    200,
                    url,
                    '{"1145360":{"success":true,"data":{"name":"Hades","is_free":false}}}',
                    {},
                )
            if "appreviews" in url:
                return Response(
                    200,
                    url,
                    '{"query_summary":{"total_reviews":200,"total_positive":190}}',
                    {},
                )
            return Response(200, url, '{"positive":1,"negative":1}', {})

    e = SteamEnricher(tmp_path, client_factory=lambda: Client())
    g = e.game("Hades", region="us", language="en")
    assert g["reviews"] == {"total_reviews": 200, "total_positive": 190}


def test_region_change_misses_cache(tmp_path):
    class Client:
        def get(self, url, headers=None):
            return Response(200, url, '{"items":[]}', {})

    e = SteamEnricher(tmp_path, client_factory=lambda: Client())
    e.resolve_appid("Hades")
    e.game("Hades", region="de", language="de")
    e.game("Hades", region="us", language="en")
    assert e.status()["entries"] >= 2


def test_unavailable_store_falls_back_to_world_region(tmp_path):
    seen = []

    class Client:
        def get(self, url, headers=None):
            seen.append(url)
            if "storesearch" in url:
                return Response(200, url, '{"items":[{"id":1,"name":"X"}]}', {})
            if "cc=ru" in url:
                return Response(200, url, '{"1":{"success":false}}', {})
            return Response(200, url, '{"1":{"success":true,"data":{"name":"X","is_free":true}}}', {})

    e = SteamEnricher(tmp_path, client_factory=lambda: Client())
    g = e.game("X", region="ru", language="ru")
    assert g["available"] is True and any("cc=us" in u for u in seen)


def test_fx_conversion_marks_rate_and_date(tmp_path):
    class Client:
        def get(self, url, headers=None):
            if "storesearch" in url:
                return Response(200, url, '{"items":[{"id":1145360,"name":"Hades"}]}', {})
            if "appdetails" in url:
                return Response(
                    200,
                    url,
                    '{"1145360":{"success":true,"data":{"name":"Hades","is_free":false,'
                    '"price_overview":{"final":999,"currency":"USD"}}}}',
                    {},
                )
            if "open.er-api.com/v6/latest/USD" in url:
                return Response(
                    200,
                    url,
                    '{"result":"success","time_last_update_utc":"Mon, 08 Dec 2026 00:00:00 +0000",'
                    '"rates":{"RUB":90.0}}',
                    {},
                )
            return Response(200, url, "{}", {})

    e = SteamEnricher(tmp_path, client_factory=lambda: Client(), convert=True, currency="RUB")
    g = e.game("Hades", region="us", language="en")
    assert g["fx"] == {
        "currency": "RUB",
        "amount": 899.1,
        "rate": 90.0,
        "date": "Mon, 08 Dec 2026 00:00:00 +0000",
        "source": "open.er-api.com",
    }


def test_game_keeps_child_cache_entries_and_fx_uses_current_price(tmp_path):
    class Client:
        def get(self, url, headers=None):
            if "storesearch" in url:
                return Response(200, url, '{"items":[{"id":1145360,"name":"Hades"}]}', {})
            if "steamspy" in url:
                return Response(200, url, '{"tags":{"Action":10},"positive":9,"negative":1}', {})
            if "appdetails" in url:
                return Response(
                    200,
                    url,
                    '{"1145360":{"success":true,"data":{"name":"Hades","price_overview":{"final":1000,"currency":"USD"},'
                    '"genres":[],"screenshots":[]}}}',
                    {},
                )
            if "appreviews" in url:
                return Response(200, url, '{"query_summary":{"total_positive":9,"total_reviews":10}}', {})
            if "open.er-api" in url:
                return Response(200, url, '{"rates":{"EUR":0.5},"time_last_update_utc":"today"}', {})
            return Response(404, url, "{}", {})

    e = SteamEnricher(tmp_path, client_factory=lambda: Client(), convert=True, currency="EUR")
    first = e.game("Hades", region="us", language="en")
    assert first["fx"]["amount"] == 5.0
    assert e.cached_tags("Hades") == ["Action"]
    e.store.write({**e.store.read({}), "appdetails:1145360:us:en": None})
    second = e.game("Hades", region="us", language="en", refresh=True)
    assert second["fx"]["amount"] == 5.0
    fx = e._fx(20.0, "USD")
    assert fx["amount"] == 10.0


def test_transient_steam_failure_is_not_cached(tmp_path):
    class Client:
        def get(self, url, headers=None):
            return Response(500, url, "{}", {})

    e = SteamEnricher(tmp_path, client_factory=lambda: Client())
    assert e.resolve_appid("Hades") is None
    assert e.store.read({}) == {}
