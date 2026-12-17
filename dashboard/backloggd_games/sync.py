"""Background library sync: scrape all lists, then replace the cache atomically."""

from __future__ import annotations

import logging
import threading
from datetime import UTC, datetime
from pathlib import Path

from . import anubis, paths
from .constants import LISTS
from .errors import PluginError, error
from .library import build_library
from .scraper import (
    PAGE_SIZE,
    STATUS_LISTS,
    fetch_list,
    fetch_profile,
    order_url,
    parse_cards,
)

EXTRA_LISTS = tuple(name for name in LISTS if name not in STATUS_LISTS)
logger = logging.getLogger(__name__)


def _now_iso() -> str:
    return datetime.now(UTC).isoformat()


def _default_emit(payload: dict) -> None:
    try:
        from hermes_cli.plugin_events import broadcast_plugin_event
    except ImportError:
        return
    try:
        broadcast_plugin_event(paths.PLUGIN_ID, payload.get("event", "sync.progress"), payload)
    except Exception:  # noqa: BLE001 - event transport must never break a sync
        return


class SyncEngine:
    """One sync at a time, cancellable between requests."""

    def __init__(
        self,
        data_dir: Path,
        *,
        client_factory,
        library_store,
        state_store,
        emit=None,
        username_getter=None,
        max_pages: int = 20,
        delay_ms: int = 500,
        backup_fn=None,
        on_saved=None,
        write_seq_getter=None,
        save_library=None,
    ):
        self.data_dir = Path(data_dir)
        self._client_factory = client_factory
        self.library_store = library_store
        self.state_store = state_store
        self._emit_fn = emit or _default_emit
        self._username_getter = username_getter
        self.max_pages = max_pages
        self.delay_ms = delay_ms
        self._backup_fn = backup_fn
        self._on_saved = on_saved
        self._write_seq_getter = write_seq_getter
        self._save_library = save_library
        self._start_write_seq = None
        self._restart = False
        self._lock = threading.Lock()
        self._running = False
        self._cancel = False
        self._thread: threading.Thread | None = None
        self._status: dict = {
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

    # -- public API ---------------------------------------------------------

    def start(self, profile=None) -> dict:
        with self._lock:
            if self._running:
                raise error("sync_in_progress", status=409)
            self._running = True
            self._cancel = False
            self._restart = False
            self._start_write_seq = self._write_seq_getter() if self._write_seq_getter is not None else None
            self._status.update(
                {
                    "running": True,
                    "phase": "profile",
                    "list": None,
                    "page": None,
                    "games": 0,
                    "started_at": _now_iso(),
                    "finished_at": None,
                    "error": None,
                    "cancel_requested": False,
                }
            )
            self._thread = threading.Thread(
                target=self._work,
                args=(profile,),
                name="hermes-backloggd-sync",
                daemon=True,
            )
            self._thread.start()
        return self.status()

    def status(self) -> dict:
        return dict(self._status)

    def request_cancel(self) -> None:
        with self._lock:
            self._cancel = True
            self._status["cancel_requested"] = True

    # -- worker -------------------------------------------------------------

    def _cancelled(self) -> bool:
        return self._cancel

    def _check_cancel(self) -> None:
        if self._cancel:
            raise error("sync_cancelled")

    def _set(self, **fields) -> None:
        self._status.update(fields)

    def _emit(self, payload: dict) -> None:
        try:
            self._emit_fn(payload)
        except Exception:  # noqa: BLE001 - a listener must not kill the worker
            return

    def _on_page(self, payload: dict) -> None:
        self._set(list=payload.get("list"), page=payload.get("page"), games=payload.get("games"))
        self._emit(
            {
                "event": "sync.progress",
                "phase": "lists",
                "list": payload.get("list"),
                "page": payload.get("page"),
                "games": payload.get("games"),
            }
        )

    def _username(self, profile) -> str:
        if profile is not None:
            return profile.username
        if self._username_getter is not None:
            try:
                return self._username_getter() or ""
            except Exception:  # noqa: BLE001 - a broken getter must not block syncing
                return ""
        state = self.state_store.read({})
        return state.get("username", "") if isinstance(state, dict) else ""

    def _fetch_list(self, client, username: str, name: str) -> list:
        return fetch_list(
            client,
            username,
            name,
            max_pages=self.max_pages,
            delay_ms=self.delay_ms,
            on_page=self._on_page,
            cancelled=self._cancelled,
        )

    def _fetch_order(self, client, username: str) -> list:
        cards: list = []
        seen: set[str] = set()
        for page in range(1, self.max_pages + 1):
            self._check_cancel()
            url = order_url(username, page)
            try:
                response = client.get(url)
                if response.status >= 400:
                    raise error("network_error", status=502)
                page_cards = parse_cards(anubis.solve_page(client, url, response.text))
            except PluginError as exc:
                if exc.code == "sync_cancelled":
                    raise
                raise
            for card in page_cards:
                if card.id not in seen:
                    seen.add(card.id)
                    cards.append(card)
            if len(page_cards) < PAGE_SIZE:
                break
        return cards

    def _work(self, profile) -> None:
        try:
            self._set(phase="profile")
            username = self._username(profile)
            client = self._client_factory()
            if profile is None:
                profile = fetch_profile(client, username)
            username = profile.username

            self._set(phase="lists")
            lists: dict[str, list] = {}
            for name in STATUS_LISTS:
                self._check_cancel()
                lists[name] = self._fetch_list(client, username, name)
            for name in EXTRA_LISTS:
                self._check_cancel()
                lists[name] = self._fetch_list(client, username, name)

            self._set(phase="favorites")
            self._check_cancel()

            self._set(phase="order")
            order = self._fetch_order(client, username)
            self._check_cancel()

            self._set(phase="save")
            library = build_library(profile, lists, order, _now_iso())
            if not library.games:
                previous = self.library_store.read(None)
                if isinstance(previous, dict) and previous.get("games"):
                    raise error("parse_error", status=502, reason="empty library result")
            if self._backup_fn is not None:
                try:
                    self._backup_fn()
                except Exception:  # a backup must not block a sync
                    logger.exception("library backup before sync failed")
            if self._save_library is not None:
                saved = bool(self._save_library(library, self._start_write_seq))
            elif self._write_seq_getter is not None and self._write_seq_getter() != self._start_write_seq:
                saved = False
            else:
                self.library_store.write(library.to_dict())
                saved = True
            if not saved:
                self._restart = not self._cancel
                self._emit({"event": "sync.stale", "phase": "stale"})
                self._set(phase="done", running=False, finished_at=_now_iso())
                return
            if self._on_saved is not None:
                try:
                    self._on_saved(library)
                except Exception:  # history must not block a sync
                    logger.exception("post-sync snapshot failed")

            def update_sync_state(state):
                state["last_sync"] = {
                    "at": library.synced_at,
                    "username": username,
                    "games": len(library.games),
                }
                state.pop("last_sync_error", None)
                return state

            self.state_store.update({}, update_sync_state)

            self._set(phase="done", running=False, finished_at=_now_iso())
            self._emit(
                {
                    "event": "sync.done",
                    "phase": "done",
                    "games": len(library.games),
                    "synced_at": library.synced_at,
                }
            )
        except PluginError as exc:
            self._fail(exc)
        except Exception as exc:  # noqa: BLE001 - report anything the worker hits
            self._fail(PluginError("unknown", params={"message": str(exc)}))
        finally:
            with self._lock:
                self._running = False
            if not self._status.get("finished_at"):
                self._set(running=False, finished_at=_now_iso())
            if self._restart:
                self._restart = False
                try:
                    self.start()
                except PluginError:
                    pass

    def _fail(self, exc: PluginError) -> None:
        payload = exc.to_payload()
        self._set(phase="error", running=False, error=payload, finished_at=_now_iso())

        def update_fail_state(state):
            state["last_sync_error"] = payload
            return state

        self.state_store.update({}, update_fail_state)
        self._emit({"event": "sync.error", "phase": "error", "error": payload})
