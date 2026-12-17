"""Preview backend adapter for the Backloggd plugin.

Implements the ``create_backend(context)`` contract of
``@nemoking/hermes-plugin-preview`` over the real stdlib-only
``backloggd_games`` package: config normalization, library index, statistics,
similarity, suggestions, metadata and HLTB caches and export. Demo libraries
come from ``preview/scenarios.json``; all network calls are refused and sync is
simulated so every page can be exercised without touching the internet or a
real ``~/.hermes`` directory.
"""

from __future__ import annotations

import os
import re
import shutil
import sys
import threading
import time
import uuid
from datetime import UTC, datetime, timedelta
from pathlib import Path
from urllib.parse import quote, unquote

ROOT = Path(__file__).resolve().parent.parent
DASHBOARD = ROOT / "dashboard"
if str(DASHBOARD) not in sys.path:
    sys.path.insert(0, str(DASHBOARD))

from hermes_preview.adapter import BackendContext
from hermes_preview.adapter import PreviewBackend as BasePreviewBackend
from hermes_preview.responses import FileResponse

from backloggd_games import notifications as notifications_module
from backloggd_games import writes as writes_module
from backloggd_games.config import normalize_config
from backloggd_games.enrich.hltb import HltbEnricher
from backloggd_games.enrich.meta import MetaEnricher
from backloggd_games.enrich.steam import SteamEnricher, resolve_store_region
from backloggd_games.errors import PluginError, error
from backloggd_games.library import build_library, search_key
from backloggd_games.scraper import Profile, RawCard, parse_profile_input, profile_url
from backloggd_games.service import Service
from backloggd_games.storage import write_json_atomic

LIST_NAMES = ("played", "completed", "retired", "shelved", "abandoned", "playing", "backlog", "wishlist")
HLTB_TTL_FOUND = 90 * 24 * 3600

WORDS_RE = re.compile(r"[a-z0-9]+")


def _now_iso(delta: timedelta | None = None) -> str:
    moment = datetime.now(UTC)
    if delta is not None:
        moment += delta
    return moment.isoformat()


def _normalized_title(title: str) -> str:
    return " ".join(WORDS_RE.findall((title or "").lower()))


def _hash(text: str) -> int:
    value = 0
    for char in text:
        value = (value * 31 + ord(char)) % 360
    return value


def _escape_xml(text: str) -> str:
    return str(text).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def _wrap_title(title: str, width: int = 13, max_lines: int = 4) -> list[str]:
    lines: list[str] = []
    current = ""
    for word in str(title).split():
        candidate = f"{current} {word}".strip()
        if len(candidate) <= width or not current:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    if len(lines) > max_lines:
        lines = lines[:max_lines]
        lines[-1] = lines[-1][: max(0, width - 1)].rstrip() + "…"
    return lines


def _svg_uri(svg: str) -> str:
    return "data:image/svg+xml;charset=utf-8," + quote(svg, safe="")


def cover_for(title: str, slug: str) -> str:
    hue = _hash(slug or title)
    hue2 = (hue + 38) % 360
    lines = _wrap_title(title)
    start_y = 225 - (len(lines) - 1) * 17
    spans = "".join(
        f'<text x="150" y="{start_y + index * 34}" fill="#ffffff" font-family="Georgia, serif" '
        f'font-size="27" font-weight="700" text-anchor="middle">{_escape_xml(line)}</text>'
        for index, line in enumerate(lines)
    )
    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450">'
        "<defs>"
        f'<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">'
        f'<stop offset="0" stop-color="hsl({hue},58%,38%)"/>'
        f'<stop offset="1" stop-color="hsl({hue2},64%,18%)"/>'
        "</linearGradient>"
        "</defs>"
        '<rect width="300" height="450" fill="url(#g)"/>'
        f'<circle cx="235" cy="80" r="95" fill="hsl({hue},70%,62%)" opacity="0.22"/>'
        f'<circle cx="55" cy="360" r="120" fill="hsl({hue2},70%,55%)" opacity="0.18"/>'
        '<rect x="28" y="28" width="244" height="394" rx="12" fill="none" '
        'stroke="#ffffff" stroke-opacity="0.28"/>'
        f"{spans}"
        '<text x="150" y="420" fill="#ffffff" fill-opacity="0.72" font-family="sans-serif" '
        'font-size="12" text-anchor="middle" letter-spacing="2">BACKLOGGD</text>'
        "</svg>"
    )
    return _svg_uri(svg)


def screenshot_for(title: str, slug: str, index: int) -> dict:
    hue = (_hash(slug or title) + index * 47) % 360
    second = (hue + 55) % 360
    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">'
        "<defs>"
        f'<linearGradient id="s" x1="0" y1="0" x2="1" y2="1">'
        f'<stop offset="0" stop-color="hsl({hue},55%,34%)"/>'
        f'<stop offset="1" stop-color="hsl({second},60%,16%)"/>'
        "</linearGradient>"
        "</defs>"
        '<rect width="640" height="360" fill="url(#s)"/>'
        f'<circle cx="{120 + index * 90}" cy="{110 + index * 30}" r="120" '
        f'fill="hsl({second},70%,55%)" opacity="0.22"/>'
        f'<rect x="56" y="56" width="528" height="248" rx="18" fill="none" '
        'stroke="#ffffff" stroke-opacity="0.28"/>'
        f'<text x="320" y="178" fill="#ffffff" font-family="Georgia, serif" font-size="30" '
        f'font-weight="700" text-anchor="middle">{_escape_xml(title)}</text>'
        f'<text x="320" y="218" fill="#ffffff" fill-opacity="0.72" font-family="sans-serif" '
        f'font-size="14" text-anchor="middle">Screenshot {index + 1}</text>'
        "</svg>"
    )
    uri = _svg_uri(svg)
    return {"thumbnail": uri, "full": uri}


def avatar_for(name: str) -> str:
    hue = _hash(name or "player")
    initials = "".join(part[:1].upper() for part in str(name).split()[:2]) or "?"
    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">'
        f'<rect width="128" height="128" rx="64" fill="hsl({hue},58%,42%)"/>'
        '<text x="64" y="79" fill="#ffffff" font-family="sans-serif" font-size="46" '
        f'font-weight="700" text-anchor="middle">{_escape_xml(initials)}</text>'
        "</svg>"
    )
    return _svg_uri(svg)


def _distribution(game: dict) -> list[dict]:
    total = max(20, int(game.get("plays", 1000) * 0.3))
    center = max(1, min(10, round(float(game.get("community", 7)) * 2)))
    weights = [max(1, 100 - abs(stars - center) * 24) for stars in range(10, 0, -1)]
    weight_sum = sum(weights)
    counts = [max(1, round(weight * total / weight_sum)) for weight in weights]
    return [{"stars": stars, "count": count} for stars, count in zip(range(10, 0, -1), counts)]


def meta_payload(game: dict) -> dict:
    distribution = _distribution(game)
    return {
        "community_rating": game.get("community"),
        "rating_count": sum(row["count"] for row in distribution),
        "genres": list(game.get("genres") or []),
        "year": game.get("year"),
        "plays": game.get("plays"),
        "distribution": distribution,
    }


def hltb_payload(game: dict) -> dict | None:
    hours = game.get("hours")
    if not isinstance(hours, list) or len(hours) < 3:
        return None
    return {
        "main": hours[0],
        "main_extra": hours[1],
        "completionist": hours[2],
        "matched": game["title"],
        "match": 1.0,
    }


def steam_payload(dataset: dict, game: dict, config: dict, locale: str, region: str) -> dict:
    prices = config.get("prices") or {}
    rates = dataset.get("rates") if isinstance(dataset, dict) else {}
    rates = rates if isinstance(rates, dict) else {}
    currency = str(game.get("currency") or "USD")
    price = game.get("price")
    fx = None
    if prices.get("convert") and price is not None and currency != prices.get("currency"):
        target = prices.get("currency") or "USD"
        source_rate = float(rates.get(currency, 1) or 1)
        target_rate = float(rates.get(target, 1) or 1)
        rate = round(target_rate / source_rate, 6)
        fx = {
            "currency": target,
            "amount": round(float(price) * rate, 2),
            "rate": rate,
            "date": "2026-01-01",
            "source": "preview",
        }
    plays = max(10, int(game.get("plays", 1000)))
    positive = min(plays, max(1, int(plays * min(0.98, max(0.3, float(game.get("community", 7)) / 10)))))
    appid = int(game.get("appid") or 0)
    return {
        "appid": appid,
        "name": game["title"],
        "match": 1.0,
        "available": True,
        "currency": currency,
        "price": price,
        "discount": int(game.get("discount") or 0),
        "reviews": {
            "total_positive": positive,
            "total_reviews": plays,
            "source": "steam",
        },
        "metacritic": game.get("metacritic"),
        "release": game.get("release"),
        "developer": game.get("developer"),
        "genres": list(game.get("genres") or []),
        "categories": ["Single-player", "Steam Cloud"],
        "tags": list(game.get("tags") or []),
        "owners": "20,000 .. 50,000",
        "average_playtime": int(float((game.get("hours") or [10])[0]) * 60),
        "description": game.get("description") or "",
        "screenshots": [screenshot_for(game["title"], game["slug"], index) for index in range(3)],
        "fx": fx,
        "region": region,
    }


def _spec(dataset: dict, name: str) -> dict:
    scenarios = dataset.get("scenarios") if isinstance(dataset, dict) else {}
    scenarios = scenarios if isinstance(scenarios, dict) else {}
    return scenarios.get(name) or scenarios.get("demo") or {}


def _selected(dataset: dict, spec: dict) -> list[dict]:
    games = dataset.get("games") if isinstance(dataset, dict) else []
    games = games if isinstance(games, list) else []
    if spec.get("games") == "all":
        return list(games)
    wanted = set(spec.get("games") or [])
    return [game for game in games if game.get("slug") in wanted]


def _list_counts(games: list[dict]) -> dict:
    return {
        "total": len(games),
        "played": sum(1 for game in games if "played" in game["lists"]),
        "completed": sum(1 for game in games if "completed" in game["lists"]),
        "backlog": sum(1 for game in games if "backlog" in game["lists"]),
        "wishlist": sum(1 for game in games if "wishlist" in game["lists"]),
        "favorites": sum(1 for game in games if game.get("favorite")),
    }


def _cards_for(games: list[dict]) -> list[RawCard]:
    return [
        RawCard(
            id=str(game["id"]),
            slug=game["slug"],
            title=game["title"],
            rating=game.get("rating"),
            cover=cover_for(game["title"], game["slug"]),
        )
        for game in games
    ]


def build_seed_library(games: list[dict], account: dict, synced_at: str):
    cards = _cards_for(games)
    by_slug = {card.slug: card for card in cards}
    lists: dict[str, list] = {name: [] for name in LIST_NAMES}
    for game in games:
        card = by_slug[game["slug"]]
        for name in game.get("lists") or []:
            if name in lists:
                lists[name].append(card)
    order = [by_slug[game["slug"]] for game in games if "played" in (game.get("lists") or [])]
    favorites = [by_slug[game["slug"]] for game in games if game.get("favorite")]
    profile = Profile(
        username=account.get("username") or "preview",
        display_name=account.get("display_name") or account.get("username") or "Preview",
        avatar=account.get("avatar"),
        counts=_list_counts(games),
        favorites=favorites,
    )
    return build_library(profile, lists, order, synced_at)


class OfflineHttp:
    """Never reaches the network; the sandbox seeds every cache it needs."""

    def get(self, *args, **kwargs):
        raise error("network_error", status=502)

    def post(self, *args, **kwargs):
        raise error("network_error", status=502)

    def close(self):
        return None


class PreviewGateway:
    """In-memory gateway bridge so notification settings work offline."""

    def __init__(self) -> None:
        self.job = None
        self.sent: list[tuple[str, str]] = []

    def status(self) -> dict:
        return {
            "available": True,
            "error": None,
            "job": dict(self.job) if self.job else None,
            "targets": [
                {"id": "telegram:preview", "name": "Preview chat", "type": "dm", "platform": "telegram"}
            ],
            "gateway": {"running": True, "connected": True, "state": "connected"},
            "script": "hermes-backloggd-reminders.py",
        }

    def sync_job(self, time_value: str, target: str, schedule: str = "weekly", weekday: int = 0) -> dict:
        self.job = {
            "name": "hermes-backloggd-notifications",
            "enabled": True,
            "schedule": notifications_module.schedule_expression(
                time_value, None if schedule == "daily" else int(weekday)
            ),
            "deliver": target,
        }
        return dict(self.job)

    def remove_job(self) -> bool:
        self.job = None
        return True

    def send(self, target: str, message: str) -> dict:
        self.sent.append((target, message))
        return {"ok": True}


class PreviewProfilesBridge:
    """In-memory Hermes profile bridge so the Profile settings tab works offline."""

    def __init__(self) -> None:
        self.profiles = [
            {
                "id": "default",
                "name": "default",
                "title": "default",
                "description": "",
                "isDefault": True,
                "isCurrent": True,
                "hasAvatar": False,
                "personaApplied": False,
                "pluginInstalled": True,
            }
        ]

    def current_profile(self) -> str:
        return "default"

    def list_profiles(self) -> list[dict]:
        return [dict(item) for item in self.profiles]

    def profile_exists(self, profile_id: str) -> bool:
        return any(item["id"] == profile_id for item in self.profiles)

    def create_profile(self, profile_id: str) -> Path:
        if self.profile_exists(profile_id):
            raise error("hermes_profile_exists", status=409, profile=profile_id)
        self.profiles.append(
            {
                "id": profile_id,
                "name": profile_id,
                "title": "Backloggd",
                "description": "Game librarian for the Backloggd library.",
                "isDefault": False,
                "isCurrent": False,
                "hasAvatar": True,
                "personaApplied": False,
                "pluginInstalled": True,
            }
        )
        return Path(profile_id)

    def apply_persona(
        self,
        profile_id: str,
        *,
        backup: bool = True,
        copy_missing_data: bool = False,
        replace_memory: bool = False,
    ) -> dict:
        if not self.profile_exists(profile_id):
            raise error("hermes_profile_not_found", status=404, profile=profile_id)
        for item in self.profiles:
            if item["id"] == profile_id:
                item["personaApplied"] = True
        files = ["SOUL.md", "memories/MEMORY.md", "profile.yaml", "assets/avatar.png"]
        if copy_missing_data:
            files.append("plugin-data/library.json")
        return {"profile": profile_id, "files": files, "warnings": []}

    def copy_data(self, profile_id: str, *, overwrite: bool = False) -> list[str]:
        return ["library.json"] if self.profile_exists(profile_id) else []


class PreviewService(Service):
    """Real Service with offline clients, fast enrichers and fake account calls."""

    def __init__(self, data_dir: Path, dataset: dict) -> None:
        super().__init__(
            data_dir,
            client_factory=lambda: OfflineHttp(),
            gateway_bridge=PreviewGateway(),
            profile_bridge=PreviewProfilesBridge(),
        )
        self.dataset = dataset if isinstance(dataset, dict) else {}
        self._preview_games: dict[str, dict] = {}
        self._preview_enrichment = False

    def set_preview_dataset(self, games: list[dict], enrichment: bool) -> None:
        self._preview_games = {game["title"].lower(): game for game in games}
        self._preview_slugs = {game["slug"]: game for game in games}
        self._preview_enrichment = bool(enrichment)
        self._steam = None
        self._steam_key = None

    def _meta_enricher(self) -> MetaEnricher:
        if self._meta is None:
            self._meta = MetaEnricher(self.data_dir, self._get_client, delay=0, sleep=lambda _: None)
        return self._meta

    def _hltb_enricher(self) -> HltbEnricher:
        if self._hltb is None:
            self._hltb = HltbEnricher(self.data_dir, self._get_client, sleep=lambda _: None)
        return self._hltb

    def _steam_enricher(self) -> SteamEnricher:
        config = self.get_config()
        prices = config["prices"]
        key = (bool(prices["convert"]), prices["currency"])
        if self._steam is None or self._steam_key != key:
            self._steam = SteamEnricher(
                self.data_dir,
                self._get_client,
                convert=key[0],
                currency=key[1],
                sleep=lambda _: None,
            )
            self._steam_key = key
        return self._steam

    def preview_account(self, value: str) -> dict:
        username = parse_profile_input(value)
        display = username.replace("_", " ").replace("-", " ").title()
        games = self.dataset.get("games") or []
        return {
            "username": username,
            "display_name": display or username,
            "avatar": avatar_for(display or username),
            "profile_url": profile_url(username),
            "counts": _list_counts(games),
        }

    def set_account(self, value: str) -> dict:
        info = self.preview_account(value)
        self.update_config(
            {
                "account": {
                    "username": info["username"],
                    "display_name": info.get("display_name") or "",
                    "avatar": info.get("avatar") or "",
                    "profile_url": info.get("profile_url") or profile_url(info["username"]),
                }
            }
        )
        self.clear_cache("all")
        state = self.state_store.read({})
        state = state if isinstance(state, dict) else {}
        state["username"] = info["username"]
        state["account_changed_at"] = _now_iso()
        self.state_store.write(state)
        return info

    def _preview_steam(self, title: str, region: str | None = None) -> dict | None:
        if not self._preview_enrichment:
            return None
        game = self._preview_games.get(str(title).lower())
        if not game:
            return None
        config = self.get_config()
        locale = self._client_locale()
        used_region = region or resolve_store_region(config, locale)
        return steam_payload(self.dataset, game, config, locale, used_region)

    def steam_game(self, title: str, appid: int | None = None, region: str | None = None) -> dict | None:
        del appid
        return self._preview_steam(title, region)

    def steam_prefetch(self, titles: list[str], limit: int = 8) -> dict:
        out: dict = {}
        for title in list(titles)[: max(1, min(48, int(limit or 8)))]:
            out[title] = self._preview_steam(title)
        return out


class PreviewBackend(BasePreviewBackend):
    def __init__(self, context: BackendContext) -> None:
        self.context = context
        self.dataset = context.dataset if isinstance(context.dataset, dict) else {}
        self.data_dir = Path(context.data_dir)
        os.environ["HERMES_HOME"] = str(self.data_dir / "hermes-home")
        self.lock = threading.RLock()
        self.scenario = "demo"
        self.service: PreviewService | None = None
        self.sync = self._idle_sync()
        self.sync_generation = 0
        self.sync_delay = 0.16
        self.auth_state: dict | None = None
        self.preview_pending: list[dict] = []
        self.reset("demo")

    @staticmethod
    def _idle_sync() -> dict:
        return {
            "running": False,
            "phase": "idle",
            "list": None,
            "page": None,
            "games": 0,
            "started_at": None,
            "finished_at": None,
            "error": None,
            "cancel_requested": False,
        }

    def _account(self, spec: dict) -> dict:
        if not spec.get("games"):
            return {"username": "", "display_name": "", "avatar": "", "profile_url": ""}
        account = self.dataset.get("account") or {}
        username = account.get("username") or ""
        name = account.get("display_name") or username
        return {
            "username": username,
            "display_name": account.get("display_name") or "",
            "avatar": avatar_for(name),
            "profile_url": profile_url(username),
        }

    def _config(self, spec: dict, account: dict) -> dict:
        raw = {
            "account": account,
            "appearance": {"pageSize": spec.get("pageSize") or 48},
            "data": {"autoSync": spec.get("autoSync") or "daily"},
        }
        return normalize_config(raw)

    def _synced_at(self, spec: dict) -> str:
        days = int(spec.get("staleDays") or 0)
        return _now_iso(timedelta(days=-days) if days else None)

    def _seed_library(self, games: list[dict], account: dict, spec: dict) -> None:
        library = build_seed_library(games, account, self._synced_at(spec))
        write_json_atomic(self.data_dir / "library.json", library.to_dict())

    def _seed_caches(self, games: list[dict]) -> None:
        now = _now_iso()
        meta_cache = {game["slug"]: {"v": 1, "at": now, "data": meta_payload(game)} for game in games}
        hltb_cache = {}
        steam_cache: dict[str, dict] = {}
        for game in games:
            hours = hltb_payload(game)
            if hours:
                hltb_cache[_normalized_title(game["title"])] = {
                    "v": 1,
                    "at": now,
                    "ttl": HLTB_TTL_FOUND,
                    "data": hours,
                }
            appid = int(game.get("appid") or 0)
            if appid:
                steam_cache[f"search:{search_key(game['title'])}"] = {
                    "v": 1,
                    "at": now,
                    "kind": "search",
                    "data": {"appid": appid, "name": game["title"], "match": 1.0},
                }
                steam_cache[f"tags:{appid}"] = {
                    "v": 1,
                    "at": now,
                    "kind": "tags",
                    "data": {
                        "tags": list(game.get("tags") or []),
                        "owners": "20,000 .. 50,000",
                        "average_playtime": int(float((game.get("hours") or [10])[0]) * 60),
                    },
                }
            if game.get("release"):
                steam_cache[f"game:{search_key(game['title'])}"] = {
                    "v": 1,
                    "at": now,
                    "kind": "game",
                    "data": {"release": game.get("release")},
                }
        write_json_atomic(self.data_dir / "meta_cache.json", meta_cache)
        write_json_atomic(self.data_dir / "hltb_cache.json", hltb_cache)
        write_json_atomic(self.data_dir / "steam_cache.json", steam_cache)

    def reset(self, scenario: str = "demo") -> str:
        scenarios = self.dataset.get("scenarios") or {}
        if scenario not in scenarios:
            scenario = "demo" if "demo" in scenarios else next(iter(scenarios), "demo")
        with self.lock:
            self.scenario = scenario
            self.sync_generation += 1
            self.sync = self._idle_sync()
            shutil.rmtree(self.data_dir, ignore_errors=True)
            self.data_dir.mkdir(parents=True, exist_ok=True)
            spec = _spec(self.dataset, scenario)
            account = self._account(spec)
            games = _selected(self.dataset, spec) if spec.get("games") else []
            write_json_atomic(self.data_dir / "config.json", self._config(spec, account))
            write_json_atomic(
                self.data_dir / "state.json",
                {"client_locale": "en", "chat_locale": "en"},
            )
            if spec.get("games"):
                self._seed_library(games, account, spec)
                if spec.get("enrichment"):
                    self._seed_caches(games)
            self.service = PreviewService(self.data_dir, self.dataset)
            self.service.set_preview_dataset(games, bool(spec.get("enrichment")))
            self.auth_state = None
            self.preview_pending = []
            if spec.get("games"):
                self.service.record_snapshot()
        return self.scenario

    # -- sync simulation ----------------------------------------------------

    def require_service(self) -> PreviewService:
        if self.service is None:
            raise error("unknown", status=500)
        return self.service

    def start_sync(self) -> dict:
        service = self.require_service()
        if not service.get_config()["account"]["username"]:
            raise error("not_configured", status=400)
        with self.lock:
            if self.sync.get("running"):
                raise error("sync_in_progress", status=409)
            self.sync_generation += 1
            generation = self.sync_generation
            self.sync = {
                **self._idle_sync(),
                "running": True,
                "phase": "profile",
                "started_at": _now_iso(),
            }
            thread = threading.Thread(target=self._sync_loop, args=(generation,), daemon=True)
            thread.start()
            return dict(self.sync)

    def _cancel_if_needed(self, generation: int) -> bool:
        if generation != self.sync_generation or not self.sync.get("running"):
            return True
        if self.sync.get("cancel_requested"):
            self.sync.update(
                {
                    "running": False,
                    "phase": "error",
                    "finished_at": _now_iso(),
                    "error": error("sync_cancelled").to_payload(),
                }
            )
            return True
        return False

    def _sync_loop(self, generation: int) -> None:
        try:
            delay = max(0.0, float(self.sync_delay))
            steps: list[tuple[str, str | None]] = [("profile", None)]
            steps += [("lists", name) for name in LIST_NAMES]
            steps += [("favorites", None), ("order", None), ("save", None)]
            total_steps = len(steps)
            for index, (phase, list_name) in enumerate(steps):
                time.sleep(delay)
                with self.lock:
                    if self._cancel_if_needed(generation):
                        return
                    self.sync.update(
                        {
                            "phase": phase,
                            "list": list_name,
                            "page": 1 if list_name else None,
                            "games": int(
                                (index / max(1, total_steps))
                                * len(_selected(self.dataset, _spec(self.dataset, self.scenario)))
                            ),
                        }
                    )
            time.sleep(delay)
            with self.lock:
                if self._cancel_if_needed(generation):
                    return
                spec = _spec(self.dataset, self.scenario)
                if not spec.get("games"):
                    spec = _spec(self.dataset, "demo")
                games = _selected(self.dataset, spec)
                service = self.require_service()
                config = service.get_config()
                account = config["account"]
                profile_account = {
                    "username": account.get("username") or "preview",
                    "display_name": account.get("display_name") or account.get("username") or "Preview",
                    "avatar": account.get("avatar") or avatar_for(account.get("username") or "preview"),
                }
                service.set_preview_dataset(games, bool(spec.get("enrichment")))
                library = build_seed_library(games, profile_account, _now_iso())
                service._backup_before_sync()
                service.library_store.write(library.to_dict())
                service._after_sync_saved(library)
                service._index_cache = None
                if spec.get("enrichment"):
                    self._seed_caches(games)
                state = service.state_store.read({})
                state = state if isinstance(state, dict) else {}
                state["last_sync"] = {
                    "at": library.synced_at,
                    "username": profile_account["username"],
                    "games": len(library.games),
                }
                state.pop("last_sync_error", None)
                service.state_store.write(state)
                self.sync.update(
                    {
                        "running": False,
                        "phase": "done",
                        "list": None,
                        "page": None,
                        "games": len(library.games),
                        "finished_at": _now_iso(),
                        "error": None,
                    }
                )
        except Exception as exc:  # noqa: BLE001 - the worker must report failures
            payload = exc.to_payload() if isinstance(exc, PluginError) else error("unknown").to_payload()
            with self.lock:
                self.sync.update(
                    {
                        "running": False,
                        "phase": "error",
                        "finished_at": _now_iso(),
                        "error": payload,
                    }
                )

    def cancel_sync(self) -> dict:
        with self.lock:
            if self.sync.get("running"):
                self.sync["cancel_requested"] = True
            return dict(self.sync)

    def handle(self, method: str, path: str, query: dict[str, list[str]], body: object) -> object:
        return handle_api(self, method, path, query, body)


def _qget(query: dict, key: str, default=None):
    values = query.get(key) if isinstance(query, dict) else None
    if not values:
        return default
    value = values[0] if isinstance(values, (list, tuple)) else values
    return default if value == "" else value


def _qbool(query: dict, key: str, default: bool = False) -> bool:
    value = _qget(query, key)
    if value is None:
        return default
    if isinstance(value, bool):
        return value
    return str(value).strip().lower() in ("1", "true", "yes", "on")


def _qint(query: dict, key: str, default=None):
    value = _qget(query, key)
    if value is None:
        return default
    try:
        return int(value)
    except (TypeError, ValueError):
        raise error("bad_request", status=400) from None


def _preview_auth_status(backend: PreviewBackend, service: PreviewService) -> dict:
    state = backend.auth_state
    if not isinstance(state, dict):
        return {
            "connected": False,
            "source": None,
            "username": "",
            "user_id": None,
            "connected_at": None,
            "last_validated_at": None,
            "browserAvailable": True,
        }
    username = service.get_config()["account"]["username"] or "preview"
    return {
        "connected": True,
        "source": state.get("source", "manual"),
        "username": username,
        "user_id": 1,
        "connected_at": state.get("connected_at") or _now_iso(),
        "last_validated_at": _now_iso(),
        "browserAvailable": True,
    }


def _require_preview_auth(backend: PreviewBackend) -> None:
    if not isinstance(backend.auth_state, dict):
        raise error("auth_required", status=400)


def _preview_game_row(game) -> dict:
    return {
        "slug": game.slug,
        "id": str(game.id),
        "title": game.title,
        "url": game.url,
        "cover": game.cover,
        "rating": game.rating,
        "favorite": game.favorite,
        "statuses": list(game.statuses),
        "lists": list(game.lists),
        "franchise": game.franchise,
    }


def _preview_status_for(game) -> str:
    for status in ("completed", "playing", "retired", "shelved", "abandoned"):
        if status in (game.statuses or []):
            return status
    for status in ("wishlist", "backlog", "playing", "played"):
        if status in (game.lists or []):
            return status
    return ""


def _preview_log(game) -> dict:
    status = _preview_status_for(game)
    flags = (
        dict(writes_module.status_flags(status)["form"])
        if status in writes_module.WRITE_STATUSES
        else {"is_play": False, "is_playing": False, "is_backlog": False, "is_wishlist": False}
    )
    return {
        "exists": True,
        "log_id": 1,
        "playthrough_id": 1,
        "playthrough_ids": [1],
        "status": status or None,
        "flags": flags,
        "game_liked": bool(game.favorite),
        "playthrough": {
            "id": 1,
            "title": "Log",
            "rating": game.rating,
            "review": "",
            "review_spoilers": False,
            "platform": None,
            "start_date": "",
            "finish_date": "",
            "hours_played": None,
            "mins_played": None,
        },
        "play_dates": [],
    }


def _preview_find_game(service: PreviewService, body: dict):
    library = service._require_library()
    wanted = str(body.get("slug") or body.get("gameId") or body.get("game") or "").strip()
    if not wanted:
        raise error("validation_error", status=400, field="game")
    token = wanted.rstrip("/").rsplit("/", 1)[-1].lower()
    for slug, game in library.games.items():
        if slug.lower() in (token, wanted.lower()) or str(game.id) == wanted:
            return {"id": str(game.id), "slug": slug, "title": game.title}
    folded = wanted.casefold()
    for slug, game in library.games.items():
        if (game.title or "").strip().casefold() == folded:
            return {"id": str(game.id), "slug": slug, "title": game.title}
    raise error("game_not_found", status=404, query=wanted)


def _preview_apply_write(backend: PreviewBackend, service: PreviewService, operation, params, game):
    library = service._require_library()
    updated = writes_module.patch_local_game(library, game, operation, params)
    service.library_store.write(library.to_dict())
    service._index_cache = None
    try:
        service.record_snapshot(library)
    except Exception:  # noqa: BLE001, S110 - preview snapshots are best effort
        pass
    if operation == "remove":
        return {"ok": True, "game": dict(game), "removed": True}
    row = _preview_game_row(updated) if updated is not None else dict(game)
    return {"ok": True, "game": row, "log": _preview_log(updated) if updated is not None else None}


def _preview_pending_item(backend: PreviewBackend, pending_id: str) -> dict:
    for item in backend.preview_pending:
        if item.get("id") == pending_id:
            return item
    raise error("pending_not_found", status=404)


def handle_api(backend: PreviewBackend, method: str, path: str, query: dict, body):
    service = backend.require_service()
    data = body if isinstance(body, dict) else {}

    if method == "GET" and path == "/health":
        return service.health()
    if method == "GET" and path == "/config":
        return service.get_config()
    if method == "PUT" and path == "/config":
        patch = body.get("patch") if isinstance(body, dict) else None
        if not isinstance(patch, dict):
            raise error("bad_request", status=400)
        return service.update_config(patch)
    if method == "POST" and path == "/account/preview":
        value = body.get("value") if isinstance(body, dict) else None
        if not isinstance(value, str):
            raise error("bad_request", status=400)
        return service.preview_account(value)
    if method == "POST" and path == "/account":
        value = body.get("value") if isinstance(body, dict) else None
        if not isinstance(value, str):
            raise error("bad_request", status=400)
        return service.set_account(value)
    if method == "POST" and path == "/client-locale":
        locale = body.get("locale") if isinstance(body, dict) else None
        if not isinstance(locale, str):
            raise error("bad_request", status=400)
        return service.set_client_locale(locale)
    if method == "GET" and path == "/overview":
        return service.overview()
    if method == "GET" and path == "/games":
        params = {
            "section": _qget(query, "section", "all"),
            "rating": _qint(query, "rating", None),
            "favorites": _qbool(query, "favorites", False),
            "q": _qget(query, "q", ""),
            "sort": _qget(query, "sort", "played"),
            "offset": _qint(query, "offset", 0) or 0,
            "limit": _qint(query, "limit", None),
            "seed": _qint(query, "seed", 0) or 0,
        }
        return service.games(params)
    if method == "GET" and path == "/auth":
        return _preview_auth_status(backend, service)
    if method == "POST" and path == "/auth/manual":
        cookie = body.get("cookie") if isinstance(body, dict) else None
        if not isinstance(cookie, str):
            raise error("bad_request", status=400)
        if not cookie.strip():
            raise error("auth_invalid", status=401)
        backend.auth_state = {"source": "manual", "connected_at": _now_iso()}
        return _preview_auth_status(backend, service)
    if method == "POST" and path == "/auth/browser":
        backend.auth_state = {"source": "browser", "connected_at": _now_iso()}
        return _preview_auth_status(backend, service)
    if method == "DELETE" and path == "/auth":
        backend.auth_state = None
        return _preview_auth_status(backend, service)
    log_match = re.match(r"^/games/([^/]+)/log$", path)
    if method == "GET" and log_match:
        _require_preview_auth(backend)
        wanted = unquote(log_match.group(1))
        library = service._require_library()
        for slug, entry in library.games.items():
            if slug == wanted or str(entry.id) == wanted:
                return {
                    "game": {"id": str(entry.id), "slug": slug, "title": entry.title},
                    "log": _preview_log(entry),
                }
        raise error("game_not_found", status=404, query=wanted)
    if method == "POST" and path == "/writes":
        _require_preview_auth(backend)
        if not isinstance(body, dict):
            raise error("bad_request", status=400)
        operation = body.get("operation")
        if "fields" in body and body.get("fields") is not None and not isinstance(body.get("fields"), dict):
            raise error("bad_request", status=400)
        fields = body.get("fields") if isinstance(body.get("fields"), dict) else {}
        normalized = writes_module.normalize_operation(operation, fields)
        game = _preview_find_game(service, body)
        if body.get("source") == "tool" and service.get_config()["writes"]["confirmBots"]:
            moment = datetime.now(UTC)
            item = {
                "id": uuid.uuid4().hex,
                "created_at": moment.isoformat(),
                "expires_at": (moment + timedelta(hours=24)).isoformat(),
                "user_id": 1,
                "operation": normalized["operation"],
                "game": game,
                "params": normalized["params"],
                "source": "tool",
                "status": "pending",
                "error": None,
                "result": None,
                "decided_at": None,
            }
            backend.preview_pending.append(item)
            return {"ok": True, "pending": dict(item)}
        return _preview_apply_write(backend, service, normalized["operation"], normalized["params"], game)
    if method == "GET" and path == "/pending":
        return {"items": [dict(item) for item in reversed(backend.preview_pending)]}
    pending_match = re.match(r"^/pending/([^/]+)/(approve|reject)$", path)
    if method == "POST" and pending_match:
        _require_preview_auth(backend)
        item = _preview_pending_item(backend, unquote(pending_match.group(1)))
        action = pending_match.group(2)
        expires = str(item.get("expires_at") or "")
        if item.get("status") == "pending" and expires:
            try:
                if datetime.fromisoformat(expires) <= datetime.now(UTC):
                    item["status"] = "expired"
                    item["decided_at"] = _now_iso()
            except ValueError:
                pass
        if item.get("status") == "expired":
            raise error("pending_expired", status=409)
        if item.get("status") != "pending":
            raise error("pending_conflict", status=409)
        if action == "reject":
            item["status"] = "rejected"
            item["decided_at"] = _now_iso()
            return dict(item)
        try:
            result = _preview_apply_write(backend, service, item["operation"], item["params"], item["game"])
        except PluginError as exc:
            item["status"] = "failed"
            item["error"] = {"code": exc.code, "params": dict(exc.params)}
            item["decided_at"] = _now_iso()
            return dict(item)
        item["status"] = "done"
        item["result"] = result
        item["decided_at"] = _now_iso()
        return dict(item)
    if method == "GET" and path.startswith("/games/"):
        return service.game(unquote(path[len("/games/") :]))
    if method == "GET" and path.startswith("/similar/"):
        return service.similar(
            unquote(path[len("/similar/") :]),
            limit=_qint(query, "limit", None),
            min_score=_qint(query, "min_score", None),
        )
    if method == "GET" and path == "/stats":
        return service.stats()
    if method == "GET" and path == "/suggest":
        raw_exclude = _qget(query, "exclude", "") or ""
        return service.suggest(
            source=_qget(query, "source", None),
            limit=_qint(query, "limit", None),
            exclude=[item.strip() for item in raw_exclude.split(",") if item.strip()],
        )
    if method == "GET" and path == "/meta":
        raw = _qget(query, "slugs", "") or ""
        return service.meta([item.strip() for item in raw.split(",") if item.strip()])
    if method == "GET" and path == "/steam/status":
        return service.steam_status()
    if method == "GET" and path == "/steam/game":
        title = _qget(query, "title", "")
        appid = _qint(query, "appid", None)
        region = _qget(query, "region", None)
        return service.steam_game(title, appid=appid, region=region)
    if method == "GET" and path == "/steam/prefetch":
        raw = _qget(query, "titles", "") or ""
        titles = [item.strip() for item in raw.split("|") if item.strip()]
        return service.steam_prefetch(titles, limit=_qint(query, "limit", 8) or 8)
    if method == "GET" and path == "/hltb":
        raw = _qget(query, "titles", "") or ""
        titles = [item.strip() for item in raw.split("|") if item.strip()]
        return service.hltb(titles)
    if method == "POST" and path == "/sync":
        return backend.start_sync()
    if method == "GET" and path == "/sync/status":
        with backend.lock:
            return dict(backend.sync)
    if method == "POST" and path == "/sync/cancel":
        return backend.cancel_sync()
    if method == "POST" and path == "/cache/clear":
        kind = body.get("kind") if isinstance(body, dict) else None
        if not isinstance(kind, str):
            raise error("bad_request", status=400)
        return service.clear_cache(kind)
    if method == "GET" and path == "/diagnostics":
        return service.diagnostics()
    if method == "GET" and path == "/export":
        fmt = _qget(query, "format", "json")
        body_bytes, media, name = service.export(fmt)
        return FileResponse(content=body_bytes, content_type=media, filename=name)
    if method == "GET" and path == "/history":
        return service.history()
    if method == "PUT" and path.startswith("/overlay/"):
        if not isinstance(body, dict):
            raise error("bad_request", status=400)
        slug = unquote(path[len("/overlay/") :])
        return {"personal": service.save_overlay(slug, body)}
    if method == "DELETE" and path.startswith("/overlay/"):
        return service.delete_overlay(unquote(path[len("/overlay/") :]))
    if method == "GET" and path == "/trash":
        return service.trash()
    if method == "POST" and path == "/trash/restore":
        trash_id = body.get("id") if isinstance(body, dict) else None
        if not isinstance(trash_id, str):
            raise error("bad_request", status=400)
        return service.restore_trash(trash_id)
    if method == "POST" and path == "/trash/delete":
        trash_id = body.get("id") if isinstance(body, dict) else None
        if not isinstance(trash_id, str):
            raise error("bad_request", status=400)
        return service.delete_trash(trash_id)
    if method == "POST" and path == "/import":
        if not isinstance(body, dict):
            raise error("bad_request", status=400)
        preview = body.get("preview", False)
        if not isinstance(preview, bool):
            raise error("bad_request", status=400)
        return service.import_library(
            body.get("data"),
            format=body.get("format", "auto"),
            mode=body.get("mode", "merge"),
            preview=preview,
        )
    if method == "GET" and path == "/backups":
        return service.list_backups()
    if method == "POST" and path == "/backups/restore":
        name = body.get("name") if isinstance(body, dict) else None
        if not isinstance(name, str):
            raise error("bad_request", status=400)
        return service.restore_backup(name)
    if method == "POST" and path == "/backups/delete":
        name = body.get("name") if isinstance(body, dict) else None
        if not isinstance(name, str):
            raise error("bad_request", status=400)
        return service.delete_backup(name)
    if method == "GET" and path == "/notifications/status":
        return service.notifications_status()
    if method == "PUT" and path == "/notifications":
        if not isinstance(body, dict):
            raise error("bad_request", status=400)
        return service.save_notifications(body)
    if method == "POST" and path == "/notifications/test":
        target = body.get("target") if isinstance(body, dict) else None
        if target is not None and not isinstance(target, str):
            raise error("bad_request", status=400)
        return service.notifications_test(target)
    if method == "GET" and path == "/profiles":
        return service.profiles_status()
    if method == "POST" and path == "/profiles/create":
        return service.create_librarian()
    if method == "PUT" and path == "/profiles/link":
        if not isinstance(body, dict):
            raise error("bad_request", status=400)
        apply = body.get("apply", False)
        if not isinstance(apply, bool):
            raise error("bad_request", status=400)
        return service.link_profile(body.get("name"), apply=apply)
    if method == "POST" and path == "/profiles/apply":
        if not isinstance(body, dict):
            raise error("bad_request", status=400)
        return service.apply_librarian(body.get("name"))
    if method == "DELETE" and path == "/profiles/link":
        return service.unlink_profile()
    if method == "GET" and path == "/wishlist.ics":
        return FileResponse(
            content=service.wishlist_ics().encode("utf-8"),
            content_type="text/calendar; charset=utf-8",
            filename="backloggd-wishlist.ics",
        )
    del data
    raise error("not_found", status=404)


def create_backend(context: BackendContext) -> PreviewBackend:
    return PreviewBackend(context)
