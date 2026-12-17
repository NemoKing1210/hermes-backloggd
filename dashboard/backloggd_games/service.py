"""Facade over config, library, enrichment and sync used by API and chat."""

from __future__ import annotations

import csv
import io
import json
import logging
import re
import threading
import uuid
from dataclasses import asdict
from datetime import UTC, datetime, timedelta
from pathlib import Path
from typing import ClassVar

from . import actions, budget, history, i18n, ical, importer, librarian, notifications, paths
from . import config as config_module
from . import overlay as overlay_module
from . import writes as writes_module
from .auth import AuthManager
from .auto_sync import auto_sync_due
from .constants import SECTION_IDS
from .enrich.hltb import HltbEnricher
from .enrich.meta import MetaEnricher
from .enrich.steam import SteamEnricher, resolve_store_region
from .errors import PluginError, error
from .gateway import HermesGatewayBridge
from .http import HttpClient
from .library import LibraryIndex, search_key
from .migrate import migrate_legacy
from .models import Library
from .pending import PendingStore
from .profiles import HermesProfilesBridge
from .scraper import fetch_profile, parse_profile_input, profile_url
from .similar import similar_games
from .stats import compute_stats
from .storage import JsonStore, read_json, write_json_atomic
from .suggest import suggest as build_suggestions
from .sync import SyncEngine
from .writes import BackloggdWriter, patch_local_game

VERSION = "1.5.0"
logger = logging.getLogger(__name__)
MAX_BACKUP_COPIES = 5
_BACKUP_RE = re.compile(r"^library\.backup-(\d{8}-\d{6})(?:-(\d+))?\.json$")
_FORMULA_PREFIXES = ("=", "+", "-", "@", "\t", "\r")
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


def _csv_cell(value):
    if isinstance(value, str) and value.startswith(_FORMULA_PREFIXES):
        return "'" + value
    return value


def _csv_bytes(library: Library) -> bytes:
    buffer = io.StringIO(newline="")
    writer = csv.writer(buffer)
    writer.writerow(["title", "rating", "statuses", "lists", "favorite", "url"])
    for game in library.games.values():
        writer.writerow(
            [
                _csv_cell(game.title),
                "" if game.rating is None else game.rating,
                _csv_cell(";".join(game.statuses)),
                _csv_cell(";".join(game.lists)),
                "true" if game.favorite else "false",
                _csv_cell(game.url),
            ]
        )
    return buffer.getvalue().encode("utf-8")


class Service:
    """One instance per data directory; holds stores, caches and the sync engine."""

    def __init__(
        self,
        data_dir: Path | None = None,
        *,
        client_factory=None,
        gateway_bridge=None,
        profile_bridge=None,
        browser_loader=None,
        reconcile_delay: float | None = 1.0,
        auto_sync_worker: bool = False,
        auto_sync_interval: float = 60.0,
    ):
        self.data_dir = Path(data_dir) if data_dir is not None else paths.data_dir()
        self.data_dir.mkdir(parents=True, exist_ok=True)
        self.config_path = self.data_dir / "config.json"
        self.library_store = JsonStore(self.data_dir / "library.json")
        self.state_store = JsonStore(self.data_dir / "state.json")
        self.meta_store = JsonStore(self.data_dir / "meta_cache.json")
        self.steam_store = JsonStore(self.data_dir / "steam_cache.json")
        self.hltb_store = JsonStore(self.data_dir / "hltb_cache.json")
        self.overlay_store = JsonStore(self.data_dir / "overlay.json")
        self.trash_store = JsonStore(self.data_dir / "trash.json")
        self.history_store = JsonStore(self.data_dir / "history.json")
        self.cookie_path = self.data_dir / "cookies.txt"
        self._client_factory = client_factory
        self._client = None
        self._browser_loader_override = browser_loader
        self._reconcile_delay = reconcile_delay
        self._mutation_lock = threading.RLock()
        self._writer = None
        self.auth = AuthManager(
            self.data_dir,
            browser_loader=self._load_browser_cookies,
            delay_getter=self._auth_request_delay,
            browser_available_getter=self._browser_available,
        )
        self.pending = PendingStore(self.data_dir)
        self._gateway_bridge = gateway_bridge
        self._profile_bridge = profile_bridge
        self._meta: MetaEnricher | None = None
        self._steam: SteamEnricher | None = None
        self._hltb: HltbEnricher | None = None
        self._steam_key: tuple | None = None
        self._sync: SyncEngine | None = None
        self._reconcile_timer: threading.Timer | None = None
        self._index_cache: tuple[float, LibraryIndex] | None = None
        self._lock = threading.Lock()
        self._auto_stop = threading.Event()
        self._auto_thread: threading.Thread | None = None
        self._auto_sync_interval = max(0.01, float(auto_sync_interval))
        if auto_sync_worker:
            self.start_auto_sync_worker()

    # -- clients and stores -------------------------------------------------

    def _get_client(self):
        if self._client_factory is not None:
            return self._client_factory()
        if self._client is None:
            self._client = HttpClient(self.cookie_path, delay_getter=self._auth_request_delay)
        return self._client

    def _resolve_browser_loader(self):
        if self._browser_loader_override is not None:
            return self._browser_loader_override
        try:
            import host_browser
        except ImportError as exc:
            raise error("browser_unavailable", status=503) from exc
        return host_browser.read_backloggd_cookie_header

    def _load_browser_cookies(self) -> str:
        return self._resolve_browser_loader()()

    def _browser_available(self) -> bool:
        if self._browser_loader_override is not None:
            return True
        try:
            import host_browser
        except ImportError:
            return False
        return bool(host_browser.available())

    def _auth_request_delay(self) -> float:
        config = self.get_config()
        try:
            return max(0.0, int(config["data"]["requestDelayMs"]) / 1000.0)
        except (KeyError, TypeError, ValueError):
            return 0.5

    def auth_status(self) -> dict:
        return self.auth.status()

    def connect_manual(self, cookie_header: str) -> dict:
        with self._mutation_lock:
            return self.auth.connect_manual(cookie_header)

    def connect_browser(self) -> dict:
        with self._mutation_lock:
            return self.auth.connect_browser()

    def disconnect_auth(self) -> dict:
        with self._mutation_lock:
            return self.auth.disconnect()

    # -- authenticated writes -----------------------------------------------

    def _get_writer(self):
        if self._writer is None:
            self._writer = BackloggdWriter(self.auth)
        return self._writer

    def _update_state(self, mutator):
        return self.state_store.update(
            {}, lambda current: mutator(dict(current) if isinstance(current, dict) else {})
        )

    def _write_seq(self) -> int:
        state = self.state_store.read({})
        value = state.get("write_seq") if isinstance(state, dict) else 0
        return value if isinstance(value, int) and not isinstance(value, bool) else 0

    def _next_write_seq_state(self, state: dict) -> tuple[dict, int]:
        current = state.get("write_seq") if isinstance(state, dict) else 0
        number = current if isinstance(current, int) and not isinstance(current, bool) else 0
        next_value = number + 1
        state = dict(state) if isinstance(state, dict) else {}
        state["write_seq"] = next_value
        return state, next_value

    def _bump_write_seq(self) -> int:
        result = {}

        def mutate(state):
            updated, number = self._next_write_seq_state(state)
            result["value"] = number
            return updated

        self._update_state(mutate)
        return int(result.get("value") or 0)

    def _cancel_sync_if_running(self) -> None:
        if self._sync is not None and self.sync_status().get("running"):
            self._sync.request_cancel()

    def _save_library_from_sync(self, library, start_seq) -> bool:
        with self._mutation_lock:
            if self._write_seq() != start_seq:
                return False
            self.library_store.write(library.to_dict())
            return True

    def _queue_reconcile_sync(self) -> None:
        if self._reconcile_delay is None:
            return
        with self._mutation_lock:
            existing = self._reconcile_timer
            if existing is not None and existing.is_alive():
                return
            timer = threading.Timer(float(self._reconcile_delay), self._run_reconcile_sync)
            timer.daemon = True
            self._reconcile_timer = timer
            timer.start()

    def _run_reconcile_sync(self) -> None:
        with self._mutation_lock:
            self._reconcile_timer = None
        try:
            self.start_sync()
        except Exception:  # noqa: BLE001 - background reconcile must not crash a timer thread
            return

    def _resolve_write_game(self, operation, query=None, *, slug=None, game_id=None):
        wanted = str(query or "").strip()
        slug_value = str(slug or "").strip()
        library = self._library()
        if game_id is not None and str(game_id).strip():
            ident = str(game_id).strip()
            if not ident.isdigit():
                raise error("validation_error", status=400, field="gameId")
            if library is not None:
                for candidate_slug, candidate in library.games.items():
                    if str(candidate.id) == ident:
                        return {"id": str(candidate.id), "slug": candidate_slug, "title": candidate.title}
            return {
                "id": ident,
                "slug": slug_value,
                "title": wanted or slug_value or ident,
            }
        if slug_value:
            if not re.fullmatch(r"[A-Za-z0-9._-]+", slug_value) or ".." in slug_value:
                raise error("validation_error", status=400, field="slug")
            if library is not None:
                for candidate_slug, candidate in library.games.items():
                    if candidate_slug.lower() == slug_value.lower():
                        return {"id": str(candidate.id), "slug": candidate_slug, "title": candidate.title}
            return self._get_writer().resolve_game(wanted or slug_value, slug=slug_value)
        if not wanted:
            raise error("validation_error", status=400, field="game")
        if library is not None:
            token = wanted.rstrip("/").rsplit("/", 1)[-1].lower()
            for candidate_slug, candidate in library.games.items():
                if candidate_slug.lower() in (token, wanted.lower()) or str(candidate.id) == wanted:
                    return {"id": str(candidate.id), "slug": candidate_slug, "title": candidate.title}
            folded = wanted.casefold()
            exact = [
                (candidate_slug, candidate)
                for candidate_slug, candidate in library.games.items()
                if (candidate.title or "").strip().casefold() == folded
            ]
            if len(exact) == 1:
                candidate_slug, candidate = exact[0]
                return {"id": str(candidate.id), "slug": candidate_slug, "title": candidate.title}
            if len(exact) > 1:
                candidates = [
                    {"id": str(candidate.id), "slug": candidate_slug, "title": candidate.title}
                    for candidate_slug, candidate in exact[:10]
                ]
                names = ", ".join(item["title"] for item in candidates[:5])
                raise error("game_ambiguous", status=400, query=wanted, names=names, candidates=candidates)
            items, _total = LibraryIndex(library).query(q=wanted, limit=50)
            if len(items) == 1:
                item = items[0]
                return {"id": str(item.id), "slug": item.slug, "title": item.title}
            if len(items) > 1:
                candidates = [
                    {"id": str(item.id), "slug": item.slug, "title": item.title} for item in items[:10]
                ]
                names = ", ".join(item.title for item in items[:5])
                if len(items) > 5:
                    names += ", …"
                raise error("game_ambiguous", status=400, query=wanted, names=names, candidates=candidates)
        if operation in ("add", "status"):
            return self._get_writer().resolve_game(wanted)
        raise error("game_not_found", status=404, query=wanted)

    def current_log(self, game_id: str) -> dict:
        self.auth.require_session()
        library = self._library()
        game = None
        if library is not None:
            wanted = str(game_id)
            if wanted in library.games:
                item = library.games[wanted]
                game = {"id": str(item.id), "slug": item.slug, "title": item.title}
            else:
                for candidate_slug, candidate in library.games.items():
                    if str(candidate.id) == wanted:
                        game = {"id": str(candidate.id), "slug": candidate_slug, "title": candidate.title}
                        break
        if game is None:
            ident = str(game_id)
            game = {"id": ident, "slug": "" if ident.isdigit() else ident, "title": ident}
        log = self._get_writer().current_log(game["id"])
        return {"game": game, "log": log}

    def _execute_write_normalized(self, operation: str, params: dict, game: dict) -> dict:
        self.auth.require_session()
        result = self._get_writer().apply(operation, params, game)
        library = self._library()
        updated = None
        local_failed = False
        if library is not None and str(game.get("slug") or "").strip():
            try:
                updated = patch_local_game(library, game, operation, params)
                self.library_store.write(library.to_dict())
                self._index_cache = None
            except Exception:
                logger.exception("Local library patch after Backloggd write failed")
                local_failed = True
                updated = None
            if not local_failed:
                try:
                    self.record_snapshot(library)
                except Exception:
                    logger.exception("History snapshot after Backloggd write failed")
        self._bump_write_seq()
        self._queue_reconcile_sync()
        if operation == "remove":
            return {"ok": True, "game": dict(game), "removed": True}
        row = _row(updated) if updated is not None else dict(game)
        payload = {"ok": True, "game": row, "log": result.get("log")}
        if local_failed:
            payload["local_error"] = True
        return payload

    def write(self, operation: str, game=None, fields=None, *, slug=None, game_id=None) -> dict:
        with self._mutation_lock:
            normalized = writes_module.normalize_operation(operation, fields)
            self.auth.require_session()
            resolved = self._resolve_write_game(normalized["operation"], game, slug=slug, game_id=game_id)
            return self._execute_write_normalized(normalized["operation"], normalized["params"], resolved)

    def submit_bot_write(
        self,
        operation: str,
        game=None,
        fields=None,
        *,
        slug=None,
        game_id=None,
        source: str = "tool",
    ) -> dict:
        if not self.get_config()["writes"]["confirmBots"]:
            return self.write(operation, game, fields, slug=slug, game_id=game_id)
        with self._mutation_lock:
            normalized = writes_module.normalize_operation(operation, fields)
            session = self.auth.require_session()
            resolved = self._resolve_write_game(normalized["operation"], game, slug=slug, game_id=game_id)
            item = self.pending.add(
                user_id=session["user_id"],
                operation=normalized["operation"],
                game=resolved,
                params=normalized["params"],
                source=source,
            )
            return {"ok": True, "pending": item}

    def list_pending(self) -> dict:
        return {"items": self.pending.list()}

    def approve_pending(self, pending_id: str) -> dict:
        with self._mutation_lock:
            self.pending.expire()
            item = self.pending.get(pending_id)
            if item.get("status") == "expired":
                raise error("pending_expired", status=409)
            if item.get("status") != "pending":
                raise error("pending_conflict", status=409)
            session = self.auth.require_session()
            if session.get("user_id") != item.get("user_id"):
                raise error("auth_mismatch", status=409)
            try:
                result = self._execute_write_normalized(item["operation"], item["params"], item["game"])
            except PluginError as exc:
                if exc.code in ("auth_required", "auth_expired", "auth_mismatch"):
                    raise
                return self.pending.mark_failed(
                    pending_id,
                    {
                        "code": exc.code,
                        "params": dict(exc.params),
                        "unconfirmed": exc.code == "write_unconfirmed",
                    },
                )
            return self.pending.mark_done(pending_id, result)

    def reject_pending(self, pending_id: str) -> dict:
        with self._mutation_lock:
            self.pending.expire()
            item = self.pending.get(pending_id)
            if item.get("status") == "expired":
                raise error("pending_expired", status=409)
            if item.get("status") != "pending":
                raise error("pending_conflict", status=409)
            session = self.auth.require_session()
            if session.get("user_id") != item.get("user_id"):
                raise error("auth_mismatch", status=409)
            return self.pending.mark_rejected(pending_id)

    def get_config(self) -> dict:
        return config_module.load_config(self.config_path)

    def update_config(self, patch: dict) -> dict:
        updated = config_module.save_config(patch, self.config_path)
        self._steam = None
        self._steam_key = None
        data_patch = patch.get("data") if isinstance(patch, dict) else None
        if isinstance(data_patch, dict) and (self._sync is None or not self.sync_status().get("running")):
            self._sync = None
        return updated

    def _client_locale(self) -> str:
        state = self.state_store.read({})
        locale = state.get("client_locale") if isinstance(state, dict) else None
        return i18n.resolve(locale or "en")

    def set_client_locale(self, locale: str) -> dict:
        resolved = i18n.resolve(locale)
        self._update_state(lambda state: {**state, "client_locale": resolved})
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
        with self._mutation_lock:
            info = self.preview_account(value)
            self._cancel_sync_if_running()
            if self.library_store.path.exists() and self.library_store.path.stat().st_size > 0:
                try:
                    self.create_backup()
                except Exception:
                    logger.exception("Backup before account change failed")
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

            def mutate(state):
                state["account_changed_at"] = _now_iso()
                state["username"] = info["username"]
                updated, _number = self._next_write_seq_state(state)
                return updated

            updated = self._update_state(mutate)
            if not updated.get("migrated_from_legacy"):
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

    def _overlay_games(self) -> dict:
        raw = self.overlay_store.read({})
        games = raw.get("games") if isinstance(raw, dict) else None
        return dict(games) if isinstance(games, dict) else {}

    def games(self, params: dict) -> dict:
        params = params or {}
        index = self._index()
        config = self.get_config()
        section = params.get("section") or "all"
        rating = params.get("rating")
        offset = int(params.get("offset") or 0)
        limit = max(1, min(200, int(params.get("limit") or config["appearance"]["pageSize"])))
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
        personal = self._overlay_games()
        return {
            "items": [{**_row(game), "personal": personal.get(game.slug)} for game in items],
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
        return {
            "game": {**_row(game), "personal": self._overlay_games().get(game.slug)},
            "series": family,
        }

    def stats(self) -> dict:
        library = self._require_library()
        result = compute_stats(library, self._cache_data(self.meta_store), self._cache_data(self.hltb_store))
        result["synced_at"] = library.synced_at
        result["account"] = asdict(library.account)
        result["budget"] = budget.compute_budget(library, self._cache_data(self.hltb_store))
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
        rows = []
        for item in items:
            game = item["game"]
            enrich = enrichments.get(game.slug) or {}
            rows.append(
                {
                    "slug": game.slug,
                    "id": str(game.id),
                    "title": game.title,
                    "rating": game.rating,
                    "cover": game.cover,
                    "score": item["score"],
                    "signals": item["signals"],
                    "played": item["played"],
                    "year": enrich.get("year"),
                    "genres": list(enrich.get("genres") or [])[:4],
                    "tags": list(enrich.get("tags") or [])[:4],
                    "statuses": list(game.statuses),
                    "lists": list(game.lists),
                    "favorite": bool(game.favorite),
                    "franchise": game.franchise,
                }
            )
        return {"items": rows}

    def suggest(self, source: str | None = None, limit: int | None = None, exclude=None) -> dict:
        library = self._require_library()
        config = self.get_config()
        items = build_suggestions(
            library,
            source=source or config["suggest"]["source"],
            limit=int(limit or config["suggest"]["limit"]),
            exclude=exclude or [],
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

    def steam_game(
        self, title: str, appid: int | None = None, region: str | None = None, refresh: bool = False
    ) -> dict | None:
        config = self.get_config()
        locale = self._client_locale()
        store_region = region or resolve_store_region(config, locale)
        language = config["prices"]["storeLanguage"]
        if not language or language == "auto":
            language = locale
        return self._steam_enricher().game(
            title, region=store_region, language=language, appid=appid, refresh=refresh
        )

    def steam_prefetch(self, titles: list[str], limit: int = 8) -> dict:
        config = self.get_config()
        locale = self._client_locale()
        store_region = resolve_store_region(config, locale)
        language = config["prices"]["storeLanguage"]
        if not language or language == "auto":
            language = locale
        return self._steam_enricher().prefetch(titles, store_region, language, limit=limit)

    def hltb(self, titles: list[str]) -> dict:
        cleaned: list[str] = []
        seen: set[str] = set()
        for title in titles or []:
            text = str(title or "").strip()
            key = text.casefold()
            if not text or key in seen:
                continue
            seen.add(key)
            cleaned.append(text)
            if len(cleaned) >= 48:
                break
        return self._hltb_enricher().get(cleaned)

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
                write_seq_getter=self._write_seq,
                save_library=self._save_library_from_sync,
                backup_fn=self._backup_before_sync,
                on_saved=self._after_sync_saved,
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

    def _backup_before_sync(self) -> None:
        try:
            self.create_backup()
        except Exception:  # noqa: BLE001 - a backup failure must not abort a sync
            return

    def _after_sync_saved(self, library) -> None:
        try:
            self.record_snapshot(library)
        except Exception:  # noqa: BLE001 - history must not abort a sync
            return

    def maybe_run_scheduled_sync(self, now: datetime | None = None) -> bool:
        config = self.get_config()
        if not config["account"]["username"]:
            return False
        if self.sync_status().get("running"):
            return False
        library = self._library()
        last = library.synced_at if library else None
        current = now or datetime.now(UTC)
        if not auto_sync_due(config["data"]["autoSync"], last, current):
            return False
        try:
            self.start_sync()
        except Exception:  # noqa: BLE001 - the worker tick must stay alive
            return False
        return True

    def _auto_loop(self) -> None:
        while not self._auto_stop.wait(self._auto_sync_interval):
            try:
                self.maybe_run_scheduled_sync()
            except Exception:  # keep the scheduler alive
                logger.exception("auto-sync tick failed")

    def start_auto_sync_worker(self) -> None:
        if self._auto_thread is not None and self._auto_thread.is_alive():
            return
        self._auto_stop.clear()
        self._auto_thread = threading.Thread(
            target=self._auto_loop,
            name="hermes-backloggd-auto-sync",
            daemon=True,
        )
        self._auto_thread.start()

    def stop_auto_sync_worker(self) -> None:
        self._auto_stop.set()
        thread = self._auto_thread
        if thread is not None and thread.is_alive() and thread is not threading.current_thread():
            thread.join(timeout=1.0)
        self._auto_thread = None

    # -- history ------------------------------------------------------------

    def record_snapshot(self, library=None) -> dict | None:
        lib = library if library is not None else self._library()
        if lib is None:
            return None
        snapshot = history.snapshot_from_library(lib)

        def mutate(raw):
            existing = raw.get("snapshots") if isinstance(raw, dict) else []
            snapshots = history.add_snapshot(existing if isinstance(existing, list) else [], snapshot)
            return {"version": 1, "snapshots": snapshots}

        self.history_store.update({}, mutate)
        return snapshot

    def history(self) -> dict:
        raw = self.history_store.read({})
        snapshots = raw.get("snapshots") if isinstance(raw, dict) else None
        if not isinstance(snapshots, list) or not snapshots:
            lib = self._library()
            if lib is not None:
                self.record_snapshot(lib)
                raw = self.history_store.read({})
                snapshots = raw.get("snapshots") if isinstance(raw, dict) else []
        return history.history_view(snapshots if isinstance(snapshots, list) else [])

    # -- local overlay ------------------------------------------------------

    def save_overlay(self, game_id: str, payload: dict) -> dict | None:
        with self._mutation_lock:
            game = self._find(game_id)
            normalized = overlay_module.normalize_payload(payload)
            entry = (
                None
                if overlay_module.is_empty(normalized)
                else {
                    **normalized,
                    "updated_at": _now_iso(),
                }
            )

            def mutate(raw):
                games = (
                    raw.get("games") if isinstance(raw, dict) and isinstance(raw.get("games"), dict) else {}
                )
                games = dict(games)
                if entry is None:
                    games.pop(game.slug, None)
                else:
                    games[game.slug] = entry
                return {"version": 1, "games": games}

            self.overlay_store.update({"version": 1, "games": {}}, mutate)
            return dict(entry) if entry is not None else None

    def _trash_items(self) -> list[dict]:
        raw = self.trash_store.read({})
        items = raw.get("items") if isinstance(raw, dict) else None
        return [item for item in items if isinstance(item, dict)] if isinstance(items, list) else []

    def delete_overlay(self, game_id: str) -> dict:
        with self._mutation_lock:
            try:
                game = self._find(game_id)
                slug, title = game.slug, game.title
            except PluginError:
                slug = str(game_id)
                title = slug
            personal = self._overlay_games().get(slug)
            if personal:
                entry = {
                    "id": uuid.uuid4().hex,
                    "slug": slug,
                    "title": title,
                    "personal": personal,
                    "deleted_at": _now_iso(),
                }

                def add_trash(raw):
                    items = raw.get("items") if isinstance(raw, dict) else []
                    items = (
                        [item for item in items if isinstance(item, dict)] if isinstance(items, list) else []
                    )
                    items.insert(0, entry)
                    return {"version": 1, "items": items[: overlay_module.MAX_TRASH]}

                self.trash_store.update({"version": 1, "items": []}, add_trash)

            def remove_overlay(raw):
                games = (
                    raw.get("games") if isinstance(raw, dict) and isinstance(raw.get("games"), dict) else {}
                )
                games = dict(games)
                games.pop(slug, None)
                return {"version": 1, "games": games}

            self.overlay_store.update({"version": 1, "games": {}}, remove_overlay)
            return {"deleted": slug, "moved_to_trash": bool(personal)}

    def trash(self) -> dict:
        return {"items": self._trash_items()}

    def restore_trash(self, trash_id: str) -> dict:
        with self._mutation_lock:
            items = self._trash_items()
            match = next((item for item in items if item.get("id") == trash_id), None)
            if match is None:
                raise error("trash_not_found", status=404)
            slug = str(match.get("slug") or "")
            personal = match.get("personal") if isinstance(match.get("personal"), dict) else {}
            if slug and personal:

                def put_overlay(raw):
                    games = (
                        raw.get("games")
                        if isinstance(raw, dict) and isinstance(raw.get("games"), dict)
                        else {}
                    )
                    games = dict(games)
                    games[slug] = personal
                    return {"version": 1, "games": games}

                self.overlay_store.update({"version": 1, "games": {}}, put_overlay)

            def remove_trash(raw):
                current_items = raw.get("items") if isinstance(raw, dict) else []
                current_items = (
                    [item for item in current_items if isinstance(item, dict)]
                    if isinstance(current_items, list)
                    else []
                )
                return {"version": 1, "items": [item for item in current_items if item.get("id") != trash_id]}

            self.trash_store.update({"version": 1, "items": []}, remove_trash)
            return {"slug": slug, "personal": personal}

    def delete_trash(self, trash_id: str) -> dict:
        with self._mutation_lock:
            removed = {"found": False}

            def mutate(raw):
                items = raw.get("items") if isinstance(raw, dict) else []
                items = [item for item in items if isinstance(item, dict)] if isinstance(items, list) else []
                if any(item.get("id") == trash_id for item in items):
                    removed["found"] = True
                return {"version": 1, "items": [item for item in items if item.get("id") != trash_id]}

            self.trash_store.update({"version": 1, "items": []}, mutate)
            if not removed["found"]:
                raise error("trash_not_found", status=404)
            return {"deleted": trash_id}

    # -- backups and import -------------------------------------------------

    def _backup_path(self, name: str) -> Path:
        if not isinstance(name, str) or not _BACKUP_RE.match(name):
            raise error("backup_not_found", status=404)
        path = self.data_dir / name
        if not path.is_file():
            raise error("backup_not_found", status=404)
        return path

    def _rotate_backups(self) -> None:
        backups = [path for path in self.data_dir.iterdir() if path.is_file() and _BACKUP_RE.match(path.name)]
        backups.sort(key=lambda item: (item.stat().st_mtime, item.name), reverse=True)
        for old in backups[MAX_BACKUP_COPIES:]:
            try:
                old.unlink()
            except OSError:
                pass

    def create_backup(self) -> str | None:
        raw = self.library_store.read(None)
        if not isinstance(raw, dict):
            return None
        stamp = datetime.now(UTC).strftime("%Y%m%d-%H%M%S")
        base = f"library.backup-{stamp}"
        name = f"{base}.json"
        suffix = 1
        while (self.data_dir / name).exists():
            name = f"{base}-{suffix}.json"
            suffix += 1
        write_json_atomic(self.data_dir / name, raw)
        self._rotate_backups()
        return name

    def list_backups(self) -> dict:
        items = []
        for path in self.data_dir.iterdir():
            if not path.is_file() or not _BACKUP_RE.match(path.name):
                continue
            stat = path.stat()
            items.append(
                {
                    "name": path.name,
                    "size": stat.st_size,
                    "modified_at": datetime.fromtimestamp(stat.st_mtime, UTC).isoformat(),
                }
            )
        items.sort(key=lambda item: (item["modified_at"], item["name"]), reverse=True)
        return {"items": items}

    def restore_backup(self, name: str) -> dict:
        path = self._backup_path(name)
        raw = read_json(path, None)
        if not isinstance(raw, dict) or not isinstance(raw.get("games"), dict):
            raise error("backup_not_found", status=404)
        with self._mutation_lock:
            self._cancel_sync_if_running()
            self.library_store.write(raw)
            self._index_cache = None
            self._bump_write_seq()
            self._after_sync_saved(self._require_library())
        return {"restored": name}

    def delete_backup(self, name: str) -> dict:
        path = self._backup_path(name)
        path.unlink()
        return {"deleted": name}

    def import_library(
        self,
        data,
        *,
        format: str = "auto",
        mode: str = "merge",
        preview: bool = False,
    ) -> dict:
        entries = importer.parse_import_payload(data, format=format)
        existing = self.library_store.read(None)
        existing = existing if isinstance(existing, dict) else {}
        plan = importer.plan_import(existing, entries, mode=mode, now=_now_iso())
        result = {
            "applied": False,
            "mode": mode,
            **plan["counts"],
            "changes": plan["changes"],
            "errors": plan["errors"],
        }
        if preview:
            return result
        with self._mutation_lock:
            games_count = len(plan["library"].get("games") or {})
            if mode == "replace" and games_count == 0 and plan.get("errors"):
                raise error("validation_error", status=400, field="entries")
            self._cancel_sync_if_running()
            backup = self.create_backup() if isinstance(existing.get("games"), dict) else None
            self.library_store.write(plan["library"])
            self._index_cache = None
            self._bump_write_seq()
            self.record_snapshot()
            result["applied"] = True
            result["backup"] = backup
            return result

    def wishlist_ics(self) -> str:
        library = self._require_library()
        raw = self.steam_store.read({})
        dates: dict[str, object] = {}
        if isinstance(raw, dict):
            for key, entry in raw.items():
                if not isinstance(entry, dict) or entry.get("kind") != "game":
                    continue
                data = entry.get("data")
                if not isinstance(data, dict):
                    continue
                day = ical.parse_release_date(data.get("release"))
                if day is None:
                    continue
                suffix = str(key).rsplit(":", 1)[-1]
                if suffix:
                    dates[suffix] = day
        events = []
        for slug, game in library.games.items():
            if "wishlist" not in (game.lists or []) or "completed" in (game.statuses or []):
                continue
            day = dates.get(search_key(game.title))
            if day is not None:
                events.append({"slug": slug, "title": game.title, "date": day, "url": game.url})
        return ical.generate_ics(events)

    # -- notifications ------------------------------------------------------

    def _gateway(self):
        if self._gateway_bridge is None:
            self._gateway_bridge = HermesGatewayBridge()
        return self._gateway_bridge

    def notifications_status(self) -> dict:
        cfg = self.get_config()["notifications"]
        status = dict(self._gateway().status())
        state = self.state_store.read({})
        locale = i18n.resolve(
            (state.get("chat_locale") or state.get("client_locale") or "en")
            if isinstance(state, dict)
            else "en"
        )
        status.update(
            {
                "enabled": cfg["enabled"],
                "time": cfg["time"],
                "schedule": cfg["schedule"],
                "weekday": cfg["weekday"],
                "target": cfg["target"],
                "includeSuggestions": cfg["includeSuggestions"],
                "includeStale": cfg["includeStale"],
                "preview": notifications.build_digest(self, locale=locale),
            }
        )
        return status

    def save_notifications(self, payload: dict) -> dict:
        if not isinstance(payload, dict):
            raise error("bad_request", status=400)
        cfg = self.get_config()["notifications"]
        enabled = payload.get("enabled", cfg["enabled"])
        if not isinstance(enabled, bool):
            raise error("validation_error", field="enabled")
        time_value = payload.get("time", cfg["time"])
        if not config_module.is_valid_time(time_value):
            raise error("validation_error", field="time")
        time_value = time_value.strip()
        target = payload.get("target", cfg["target"])
        if not config_module.is_valid_target(target):
            raise error("validation_error", field="target")
        target = target.strip()
        schedule = payload.get("schedule", cfg["schedule"])
        if not isinstance(schedule, str) or schedule.strip().lower() not in config_module.NOTIFY_SCHEDULES:
            raise error("validation_error", field="schedule")
        schedule = schedule.strip().lower()
        weekday = payload.get("weekday", cfg["weekday"])
        if isinstance(weekday, bool) or not isinstance(weekday, int) or not 0 <= weekday <= 6:
            raise error("validation_error", field="weekday")
        include_suggestions = payload.get("includeSuggestions", cfg["includeSuggestions"])
        if not isinstance(include_suggestions, bool):
            raise error("validation_error", field="includeSuggestions")
        include_stale = payload.get("includeStale", cfg["includeStale"])
        if not isinstance(include_stale, bool):
            raise error("validation_error", field="includeStale")
        bridge = self._gateway()
        if enabled:
            bridge.sync_job(time_value, target, schedule=schedule, weekday=weekday)
        else:
            try:
                bridge.remove_job()
            except PluginError as exc:
                if exc.code != "notifications_unavailable":
                    raise
        self.update_config(
            {
                "notifications": {
                    "enabled": enabled,
                    "time": time_value,
                    "schedule": schedule,
                    "weekday": weekday,
                    "target": target,
                    "includeSuggestions": include_suggestions,
                    "includeStale": include_stale,
                }
            }
        )
        return self.notifications_status()

    def notifications_test(self, target: str | None = None) -> dict:
        cfg = self.get_config()["notifications"]
        selected = target if target not in (None, "") else cfg["target"]
        if not config_module.is_valid_target(selected):
            raise error("validation_error", field="target")
        self._gateway().send(selected.strip(), notifications.test_message(actions.active_locale(self)))
        return {"ok": True}

    # -- librarian profile --------------------------------------------------

    def _profiles(self) -> HermesProfilesBridge:
        if self._profile_bridge is None:
            self._profile_bridge = HermesProfilesBridge(data_dir=self.data_dir)
        return self._profile_bridge

    def _valid_profile_name(self, name) -> str:
        if not isinstance(name, str):
            raise error("validation_error", status=400, field="profile")
        normalized = librarian.normalize_profile_id(name)
        if not librarian.is_valid_profile_id(normalized):
            raise error("validation_error", status=400, field="profile")
        return normalized

    def profiles_status(self) -> dict:
        linked = self.get_config()["librarian"]["profile"]
        available = True
        failure = None
        current = ""
        items: list[dict] = []
        try:
            bridge = self._profiles()
            current = bridge.current_profile()
            rows = bridge.list_profiles()
            items = [
                {**item, "isLinked": item.get("id") == linked}
                for item in (rows or [])
                if isinstance(item, dict)
            ]
        except PluginError as exc:
            available = False
            current = ""
            failure = exc.to_payload()
        except Exception:  # noqa: BLE001 - status must always render
            available = False
            current = ""
            failure = error("profiles_unavailable", status=503).to_payload()
        return {
            "available": available,
            "error": failure,
            "current": current,
            "target": librarian.PROFILE_ID,
            "linked": linked,
            "profiles": items,
        }

    def link_profile(self, name: str, apply: bool = False) -> dict:
        name = self._valid_profile_name(name)
        if not isinstance(apply, bool):
            raise error("bad_request", status=400)
        bridge = self._profiles()
        if not bridge.profile_exists(name):
            raise error("hermes_profile_not_found", status=404, profile=name)
        applied = None
        if apply:
            applied = bridge.apply_persona(name, backup=True, copy_missing_data=True)
        self.update_config({"librarian": {"profile": name}})
        return {
            **self.profiles_status(),
            "result": {"linked": name, "applied": applied},
        }

    def create_librarian(self) -> dict:
        bridge = self._profiles()
        profile_id = librarian.PROFILE_ID
        bridge.create_profile(profile_id)
        applied = bridge.apply_persona(profile_id, backup=False, replace_memory=True)
        copied = bridge.copy_data(profile_id, overwrite=False)
        if copied:
            applied = {
                **applied,
                "files": [*applied.get("files", []), *(f"plugin-data/{name}" for name in copied)],
            }
        self.update_config({"librarian": {"profile": profile_id}})
        return {
            **self.profiles_status(),
            "result": {"created": profile_id, "applied": applied},
        }

    def apply_librarian(self, name: str) -> dict:
        name = self._valid_profile_name(name)
        bridge = self._profiles()
        if not bridge.profile_exists(name):
            raise error("hermes_profile_not_found", status=404, profile=name)
        applied = bridge.apply_persona(name, backup=True, copy_missing_data=True)
        return {"result": applied}

    def unlink_profile(self) -> dict:
        self.update_config({"librarian": {"profile": ""}})
        return self.profiles_status()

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
            payload = library.to_dict()
            payload["personal"] = self._overlay_games()
            body = json.dumps(payload, ensure_ascii=False, indent=2)
            return body.encode("utf-8"), "application/json", "backloggd-library.json"
        raise error("bad_request", status=400)

    def diagnostics(self) -> dict:
        state = self.state_store.read({})
        state = state if isinstance(state, dict) else {}
        legacy = paths.hermes_home() / "plugins" / "backloggd-games"
        library = self._library()
        _config, config_error = config_module.load_config_result(self.config_path)
        corrupt_files = sorted(path.name for path in self.data_dir.glob("*.corrupt*") if path.is_file())
        backups = self.list_backups()["items"]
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
                "config": config_error,
                "overlay": self.overlay_store.last_error,
                "history": self.history_store.last_error,
            },
            "corrupt_files": corrupt_files,
            "backups": {"count": len(backups), "items": backups},
            "last_sync": state.get("last_sync"),
            "legacy_plugin": {"present": legacy.is_dir(), "path": str(legacy)},
        }

    # -- chat ---------------------------------------------------------------

    def chat_reply(self, raw_args: str, locale: str = "en") -> str:
        active = actions.active_locale(self, locale)
        args = (raw_args or "").strip()
        words = args.split()
        command = actions.resolve_chat_command(words[0]) if words else ""
        try:
            return self._chat(command, words, args, active)
        except PluginError as exc:
            return i18n.translate(f"errors.{exc.code}", active, **exc.params)

    def _chat(self, command: str, words: list[str], args: str, locale: str) -> str:
        if not args:
            return self._chat_summary(locale)
        if command == "help":
            return i18n.translate("chat.help", locale)
        if command == "status":
            return self._chat_status(locale)
        if command == "setup":
            value = " ".join(words[1:]).strip()
            if not value:
                return i18n.translate("errors.invalid_username", locale, value=value)
            info = actions.setup_account(self, value)
            return i18n.translate("chat.setup_started", locale, username=info.get("username") or value)
        if command == "sync":
            actions.start_sync(self)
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
        resolved = actions.resolve_language(code)
        if resolved is None:
            return i18n.translate("chat.lang_unsupported", locale, locale=code or "—")
        actions.set_language(self, resolved)
        return i18n.translate("chat.lang_set", resolved, locale=resolved)

    def _chat_top(self, command: str, words: list[str], locale: str) -> str:
        limit = 5
        if len(words) > 1 and words[1].isdigit():
            limit = max(1, min(15, int(words[1])))
        self._require_chat_library(locale)
        if command == "suggest":
            header = i18n.translate("chat.suggest_header", locale)
            items = actions.suggest(self, source="both", limit=limit)["items"]
            lines = [f"• {item['title']}" for item in items]
        else:
            header = i18n.translate("chat.top_header", locale)
            lines = [f"• {row['title']} — {row['rating']}/10" for row in actions.top(self, limit)]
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
            if _SERVICE is not None:
                _SERVICE.stop_auto_sync_worker()
            _SERVICE = Service(data_dir=target, auto_sync_worker=True)
        return _SERVICE


__all__ = ["IDLE_SYNC", "VERSION", "Service", "get_service"]
