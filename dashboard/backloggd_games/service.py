"""Facade over config, library, enrichment and sync used by API and chat."""

from __future__ import annotations

import csv
import io
import json
import threading
from dataclasses import asdict
from datetime import UTC, datetime, timedelta
from pathlib import Path
from typing import ClassVar

from . import config as config_module
from . import i18n, paths
from .constants import SECTION_IDS
from .enrich.hltb import HltbEnricher
from .enrich.meta import MetaEnricher
from .enrich.steam import SteamEnricher, resolve_store_region
from .errors import PluginError, error
from .http import HttpClient
from .library import LibraryIndex
from .migrate import migrate_legacy
from .models import Library
from .scraper import fetch_profile, parse_profile_input, profile_url
from .similar import similar_games
from .stats import compute_stats
from .storage import JsonStore
from .suggest import suggest as build_suggestions
from .sync import SyncEngine

VERSION = "1.1.0"
IDLE_SYNC = {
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


def _now_iso() -> str:
    return datetime.now(UTC).isoformat()


def _row(game) -> dict:
    return {
        "slug": game.slug,
        "id": game.id,
        "title": game.title,
        "url": game.url,
        "cover": game.cover,
        "rating": game.rating,
        "favorite": game.favorite,
        "statuses": list(game.statuses),
        "lists": list(game.lists),
        "franchise": game.franchise,
    }


def _csv_bytes(library: Library) -> bytes:
    buffer = io.StringIO(newline="")
    writer = csv.writer(buffer)
    writer.writerow(["title", "rating", "statuses", "lists", "favorite", "url"])
    for game in library.games.values():
        writer.writerow(
            [
                game.title,
                "" if game.rating is None else game.rating,
                ";".join(game.statuses),
                ";".join(game.lists),
                "true" if game.favorite else "false",
                game.url,
            ]
        )
    return buffer.getvalue().encode("utf-8")


class Service:
    """One instance per data directory; holds stores, caches and the sync engine."""

    def __init__(self, data_dir: Path | None = None, *, client_factory=None):
        self.data_dir = Path(data_dir) if data_dir is not None else paths.data_dir()
        self.data_dir.mkdir(parents=True, exist_ok=True)
        self.config_path = self.data_dir / "config.json"
        self.library_store = JsonStore(self.data_dir / "library.json")
        self.state_store = JsonStore(self.data_dir / "state.json")
        self.meta_store = JsonStore(self.data_dir / "meta_cache.json")
        self.steam_store = JsonStore(self.data_dir / "steam_cache.json")
        self.hltb_store = JsonStore(self.data_dir / "hltb_cache.json")
        self.cookie_path = self.data_dir / "cookies.txt"
        self._client_factory = client_factory
        self._client = None
        self._meta: MetaEnricher | None = None
        self._steam: SteamEnricher | None = None
        self._hltb: HltbEnricher | None = None
        self._steam_key: tuple | None = None
        self._sync: SyncEngine | None = None
        self._index_cache: tuple[float, LibraryIndex] | None = None
        self._lock = threading.Lock()

    # -- clients and stores -------------------------------------------------

    def _get_client(self):
        if self._client_factory is not None:
            return self._client_factory()
        if self._client is None:
            self._client = HttpClient(self.cookie_path)
        return self._client

    def get_config(self) -> dict:
        return config_module.load_config(self.config_path)

    def update_config(self, patch: dict) -> dict:
        updated = config_module.save_config(patch, self.config_path)
        self._steam = None
        self._steam_key = None
        return updated

    def _client_locale(self) -> str:
        state = self.state_store.read({})
        locale = state.get("client_locale") if isinstance(state, dict) else None
        return i18n.resolve(locale or "en")

    def set_client_locale(self, locale: str) -> dict:
        resolved = i18n.resolve(locale)
        state = self.state_store.read({})
        state = state if isinstance(state, dict) else {}
        state["client_locale"] = resolved
        self.state_store.write(state)
        return {"locale": resolved}

    # -- account ------------------------------------------------------------

    def preview_account(self, value: str) -> dict:
        username = parse_profile_input(value)
        profile = fetch_profile(self._get_client(), username)
        return {
            "username": profile.username,
            "display_name": profile.display_name,
            "avatar": profile.avatar,
            "profile_url": profile_url(profile.username),
            "counts": dict(profile.counts),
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
        state["account_changed_at"] = _now_iso()
        state["username"] = info["username"]
        self.state_store.write(state)
        migrate_legacy(paths.legacy_dir(), self.library_store, self.state_store, info["username"])
        return info

    def health(self) -> dict:
        config = self.get_config()
        library = self._library()
        return {
            "version": VERSION,
            "configured": bool(config["account"]["username"]),
            "has_library": library is not None,
            "synced_at": library.synced_at if library else None,
            "games": len(library.games) if library else 0,
            "username": config["account"]["username"] or None,
        }

    # -- library ------------------------------------------------------------

    def _library(self) -> Library | None:
        raw = self.library_store.read(None)
        if raw is None:
            return None
        if not isinstance(raw, dict):
            self.library_store.quarantine()
            return None
        return Library.from_dict(raw)

    def _require_library(self) -> Library:
        library = self._library()
        if library is None:
            raise error("cache_missing", status=409)
        return library

    def _index(self) -> LibraryIndex:
        try:
            mtime = self.library_store.path.stat().st_mtime
        except FileNotFoundError as exc:
            raise error("cache_missing", status=409) from exc
        if self._index_cache is not None and self._index_cache[0] == mtime:
            return self._index_cache[1]
        index = LibraryIndex(self._require_library())
        self._index_cache = (mtime, index)
        return index

    def _cache_data(self, store: JsonStore) -> dict[str, dict]:
        raw = store.read({})
        if not isinstance(raw, dict):
            return {}
        out: dict[str, dict] = {}
        for slug, entry in raw.items():
            if isinstance(entry, dict) and isinstance(entry.get("data"), dict):
                out[str(slug)] = entry["data"]
        return out

    def _is_stale(self, synced_at: str | None, hours: int) -> bool:
        """True when the last sync is older than ``hours`` or unreadable."""
        try:
            stamped = datetime.fromisoformat(str(synced_at or ""))
        except ValueError:
            return True
        if stamped.tzinfo is None:
            stamped = stamped.replace(tzinfo=UTC)
        return datetime.now(UTC) - stamped > timedelta(hours=hours)

    def overview(self) -> dict:
        library = self._require_library()
        index = self._index()
        config = self.get_config()
        stats = compute_stats(library, self._cache_data(self.meta_store), self._cache_data(self.hltb_store))
        hours = max(1, int(config["data"]["staleAfterHours"]))
        return {
            "account": asdict(library.account),
            "synced_at": library.synced_at,
            "stale": self._is_stale(library.synced_at, hours),
            "total": len(library.games),
            "counts": dict(library.counts),
            "sections": [{"id": name, "count": len(index.section(name))} for name in SECTION_IDS],
            "rating_histogram": stats["rating_histogram"],
            "favorites": [_row(item) for item in index.section("favorites")][:24],
            "top_games": stats["top_games"],
            "recent": stats["recent"],
            "series": stats["series"],
            "dropped": stats["dropped"],
            "cache": {
                "library": self.library_store.path.exists(),
                "meta": len(self._cache_data(self.meta_store)),
                "steam": len(self._cache_data(self.steam_store)),
                "hltb": len(self._cache_data(self.hltb_store)),
            },
        }

    def games(self, params: dict) -> dict:
        params = params or {}
        index = self._index()
        config = self.get_config()
        section = params.get("section") or "all"
        rating = params.get("rating")
        offset = int(params.get("offset") or 0)
        limit = int(params.get("limit") or config["appearance"]["pageSize"])
        sort = params.get("sort") or config["appearance"]["defaultSort"]
        query = str(params.get("q") or "")
        favorites = bool(params.get("favorites"))
        items, total = index.query(
            section=str(section),
            rating=int(rating) if rating not in (None, "") else None,
            favorites=favorites,
            q=query,
            sort=str(sort),
            offset=offset,
            limit=limit,
            seed=int(params.get("seed") or 0),
        )
        return {
            "items": [_row(game) for game in items],
            "total": total,
            "offset": max(0, offset),
            "limit": limit,
        }

    def _find(self, game_id: str):
        library = self._require_library()
        wanted = str(game_id)
        if wanted in library.games:
            return library.games[wanted]
        for game in library.games.values():
            if game.id == wanted:
                return game
        raise error("game_not_found", status=404)

    def game(self, game_id: str) -> dict:
        library = self._require_library()
        game = self._find(game_id)
        family = [
            _row(other)
            for other in library.games.values()
            if other.franchise and other.franchise == game.franchise and other.id != game.id
        ]
        return {"game": _row(game), "series": family}

    def stats(self) -> dict:
        library = self._require_library()
        result = compute_stats(library, self._cache_data(self.meta_store), self._cache_data(self.hltb_store))
        result["synced_at"] = library.synced_at
        result["account"] = asdict(library.account)
        return result

    def _similar_enrichments(self, library: Library) -> dict[str, dict]:
        """Meta data plus any Steam tags already in the cache, keyed by slug."""
        meta = self._cache_data(self.meta_store)
        steam = self._steam_enricher()
        merged: dict[str, dict] = {}
        for slug, game in library.games.items():
            data = dict(meta.get(slug) or {})
            tags = steam.cached_tags(game.title)
            if tags:
                data["tags"] = tags
            if data:
                merged[slug] = data
        return merged

    def similar(self, game_id: str, limit: int | None = None, min_score: int | None = None) -> dict:
        library = self._require_library()
        config = self.get_config()
        target = self._find(game_id)
        enrichments = self._similar_enrichments(library)
        items = similar_games(
            target,
            list(library.games.values()),
            enrichments=enrichments,
            limit=int(limit or config["similar"]["limit"]),
            min_score=int(min_score if min_score is not None else config["similar"]["minScore"]),
        )
        return {
            "items": [
                {
                    "slug": item["game"].slug,
                    "title": item["game"].title,
                    "rating": item["game"].rating,
                    "cover": item["game"].cover,
                    "score": item["score"],
                    "signals": item["signals"],
                    "played": item["played"],
                }
                for item in items
            ]
        }

    def suggest(self, source: str | None = None, limit: int | None = None) -> dict:
        library = self._require_library()
        config = self.get_config()
        items = build_suggestions(
            library,
            source=source or config["suggest"]["source"],
            limit=int(limit or config["suggest"]["limit"]),
        )
        return {
            "items": [
                {
                    **_row(item["game"]),
                    "score": item["score"],
                    "reasons": item["reasons"],
                }
                for item in items
            ]
        }

    # -- enrichment ---------------------------------------------------------

    def _meta_enricher(self) -> MetaEnricher:
        if self._meta is None:
            self._meta = MetaEnricher(self.data_dir, self._get_client)
        return self._meta

    def _hltb_enricher(self) -> HltbEnricher:
        if self._hltb is None:
            self._hltb = HltbEnricher(self.data_dir, self._get_client)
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
            )
            self._steam_key = key
        return self._steam

    def meta(self, slugs: list[str]) -> dict:
        return self._meta_enricher().get(slugs)

    def steam_game(self, title: str, appid: int | None = None, region: str | None = None) -> dict | None:
        config = self.get_config()
        locale = self._client_locale()
        store_region = region or resolve_store_region(config, locale)
        language = config["prices"]["storeLanguage"]
        if not language or language == "auto":
            language = locale
        return self._steam_enricher().game(title, region=store_region, language=language, appid=appid)

    def steam_prefetch(self, titles: list[str], limit: int = 8) -> dict:
        config = self.get_config()
        locale = self._client_locale()
        store_region = resolve_store_region(config, locale)
        language = config["prices"]["storeLanguage"]
        if not language or language == "auto":
            language = locale
        return self._steam_enricher().prefetch(titles, store_region, language, limit=limit)

    def hltb(self, titles: list[str]) -> dict:
        return self._hltb_enricher().get(titles)

    def steam_status(self) -> dict:
        config = self.get_config()
        locale = self._client_locale()
        status = dict(self._steam_enricher().status())
        status.update(
            {
                "region": resolve_store_region(config, locale),
                "currency": config["prices"]["currency"],
                "convert": config["prices"]["convert"],
            }
        )
        return status

    def meta_status(self) -> dict:
        return {"entries": len(self._cache_data(self.meta_store))}

    def hltb_status(self) -> dict:
        return {"entries": len(self._cache_data(self.hltb_store))}

    # -- sync ---------------------------------------------------------------

    def _engine(self) -> SyncEngine:
        if self._sync is None:
            config = self.get_config()
            self._sync = SyncEngine(
                self.data_dir,
                client_factory=self._get_client,
                library_store=self.library_store,
                state_store=self.state_store,
                username_getter=lambda: self.get_config()["account"]["username"],
                max_pages=int(config["data"]["maxPages"]),
                delay_ms=int(config["data"]["requestDelayMs"]),
            )
        return self._sync

    def start_sync(self) -> dict:
        if not self.get_config()["account"]["username"]:
            raise error("not_configured", status=400)
        return self._engine().start()

    def sync_status(self) -> dict:
        if self._sync is None:
            return dict(IDLE_SYNC)
        return self._sync.status()

    def cancel_sync(self) -> dict:
        if self._sync is not None:
            self._sync.request_cancel()
        return self.sync_status()

    # -- maintenance --------------------------------------------------------

    _CACHE_FILES: ClassVar[dict[str, str]] = {
        "library": "library.json",
        "meta": "meta_cache.json",
        "steam": "steam_cache.json",
        "hltb": "hltb_cache.json",
    }

    def clear_cache(self, kind: str) -> dict:
        kinds = list(self._CACHE_FILES) if kind == "all" else [kind]
        for name in kinds:
            filename = self._CACHE_FILES.get(name)
            if filename is None:
                raise error("bad_request", status=400)
            JsonStore(self.data_dir / filename).clear()
        self._index_cache = None
        return {"cleared": kinds}

    def export(self, fmt: str) -> tuple[bytes, str, str]:
        library = self._require_library()
        if fmt == "csv":
            return _csv_bytes(library), "text/csv", "backloggd-library.csv"
        if fmt == "json":
            body = json.dumps(library.to_dict(), ensure_ascii=False, indent=2)
            return body.encode("utf-8"), "application/json", "backloggd-library.json"
        raise error("bad_request", status=400)

    def diagnostics(self) -> dict:
        state = self.state_store.read({})
        state = state if isinstance(state, dict) else {}
        legacy = paths.hermes_home() / "plugins" / "backloggd-games"
        library = self._library()
        return {
            "version": VERSION,
            "data_dir": str(self.data_dir),
            "hermes_home": str(paths.hermes_home()),
            "config_path": str(self.config_path),
            "library": {
                "present": self.library_store.path.exists(),
                "games": len(library.games) if library else 0,
                "synced_at": library.synced_at if library else None,
            },
            "caches": {
                name: (self.data_dir / filename).exists() for name, filename in self._CACHE_FILES.items()
            },
            "last_errors": {
                "library": self.library_store.last_error,
                "sync": state.get("last_sync_error"),
            },
            "last_sync": state.get("last_sync"),
            "legacy_plugin": {"present": legacy.is_dir(), "path": str(legacy)},
        }

    # -- chat ---------------------------------------------------------------

    def chat_reply(self, raw_args: str, locale: str = "en") -> str:
        state = self.state_store.read({})
        state = state if isinstance(state, dict) else {}
        active = i18n.resolve(state.get("chat_locale") or state.get("client_locale") or locale)
        args = (raw_args or "").strip()
        words = args.split()
        command = words[0].lower() if words else ""
        try:
            return self._chat(command, words, args, active)
        except PluginError as exc:
            return i18n.translate(f"errors.{exc.code}", active, **exc.params)

    def _chat(self, command: str, words: list[str], args: str, locale: str) -> str:
        if not args:
            return self._chat_summary(locale)
        if command == "status":
            return self._chat_status(locale)
        if command == "setup":
            value = " ".join(words[1:]).strip()
            if not value:
                return i18n.translate("errors.invalid_username", locale, value=value)
            info = self.set_account(value)
            self.start_sync()
            return i18n.translate("chat.setup_started", locale, username=info.get("username") or value)
        if command == "sync":
            self.start_sync()
            return i18n.translate("chat.sync_started", locale)
        if command == "lang":
            return self._chat_lang(words[1] if len(words) > 1 else "", locale)
        if command in ("top", "suggest"):
            return self._chat_top(command, words, locale)
        if command in ("playing", "backlog", "wishlist", "completed", "dropped"):
            return self._chat_section(command, locale)
        return self._chat_search(args, locale)

    def _chat_summary(self, locale: str) -> str:
        config = self.get_config()
        username = config["account"]["username"]
        if not username:
            return i18n.translate("chat.not_configured", locale)
        library = self._library()
        if library is None:
            return i18n.translate("chat.no_library", locale)
        return i18n.translate(
            "chat.summary",
            locale,
            username=username,
            total=len(library.games),
            when=(library.synced_at or "—")[:10],
        )

    def _chat_status(self, locale: str) -> str:
        config = self.get_config()
        username = config["account"]["username"]
        if not username:
            return i18n.translate("chat.not_configured", locale)
        library = self._library()
        lines = [
            i18n.translate(
                "chat.status_ok",
                locale,
                username=username,
                total=len(library.games) if library else 0,
                when=(library.synced_at or "—")[:10] if library else "—",
            )
        ]
        status = self.sync_status()
        if status.get("running"):
            lines.append(
                i18n.translate(
                    "chat.status_sync",
                    locale,
                    phase=status.get("phase") or "",
                    list=f" · {status['list']}" if status.get("list") else "",
                )
            )
        return "\n".join(lines)

    def _chat_lang(self, code: str, locale: str) -> str:
        candidate = (code or "").strip().lower().replace("_", "-")
        base = candidate.split("-", 1)[0]
        known = candidate in i18n.SUPPORTED_LOCALES or base in i18n.SUPPORTED_LOCALES
        if not known:
            return i18n.translate("chat.lang_unsupported", locale, locale=code or "—")
        resolved = i18n.resolve(candidate)
        state = self.state_store.read({})
        state = state if isinstance(state, dict) else {}
        state["chat_locale"] = resolved
        self.state_store.write(state)
        return i18n.translate("chat.lang_set", resolved, locale=resolved)

    def _chat_top(self, command: str, words: list[str], locale: str) -> str:
        limit = 5
        if len(words) > 1 and words[1].isdigit():
            limit = max(1, min(15, int(words[1])))
        library = self._require_chat_library(locale)
        if command == "suggest":
            header = i18n.translate("chat.suggest_header", locale)
            lines = [f"• {item['game'].title}" for item in build_suggestions(library, limit=limit)]
        else:
            header = i18n.translate("chat.top_header", locale)
            rated = sorted(
                (game for game in library.games.values() if game.rating is not None),
                key=lambda game: (-game.rating, game.title.lower()),
            )[:limit]
            lines = [f"• {game.title} — {game.rating}/10" for game in rated]
        if not lines:
            return f"{header}\n{i18n.translate('chat.empty', locale)}"
        return "\n".join([header, *lines])

    def _chat_section(self, command: str, locale: str) -> str:
        library = self._require_chat_library(locale)
        index = LibraryIndex(library)
        if command == "dropped":
            items = [
                game
                for game in library.games.values()
                if set(game.statuses) & {"shelved", "abandoned", "retired"}
            ]
            label = i18n.translate("sections.abandoned", locale)
        else:
            items = index.section(command)
            label = i18n.translate(f"sections.{command}", locale)
        lines = [f"• {game.title}" for game in items[:15]]
        if len(items) > 15:
            lines.append(i18n.translate("chat.more", locale, count=len(items) - 15))
        return "\n".join([f"{label} ({len(items)})", *lines])

    def _chat_search(self, query: str, locale: str) -> str:
        library = self._require_chat_library(locale)
        items, total = LibraryIndex(library).query(q=query, limit=15)
        if not items:
            return i18n.translate("chat.empty", locale)
        lines = [f"• {game.title}" for game in items]
        if total > len(items):
            lines.append(i18n.translate("chat.more", locale, count=total - len(items)))
        return "\n".join(lines)

    def _require_chat_library(self, locale: str) -> Library:
        if not self.get_config()["account"]["username"]:
            raise error("not_configured")
        return self._require_library()


_SERVICE: Service | None = None
_SERVICE_LOCK = threading.Lock()


def get_service() -> Service:
    global _SERVICE
    target = paths.data_dir()
    with _SERVICE_LOCK:
        if _SERVICE is None or _SERVICE.data_dir != target:
            _SERVICE = Service(data_dir=target)
        return _SERVICE


__all__ = ["IDLE_SYNC", "VERSION", "Service", "get_service"]
