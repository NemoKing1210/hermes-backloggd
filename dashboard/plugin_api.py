"""HTTP API for the hermes-backloggd plugin, mounted at /api/plugins/hermes-backloggd."""

from __future__ import annotations

import asyncio
import hashlib
import logging
import sys
from pathlib import Path

_DASHBOARD_DIR = Path(__file__).resolve().parent
if str(_DASHBOARD_DIR) not in sys.path:
    sys.path.insert(0, str(_DASHBOARD_DIR))

_PACKAGE_NAME = "backloggd_games"
_PACKAGE_DIR = _DASHBOARD_DIR / _PACKAGE_NAME


def _package_source_stamp(package_dir: Path) -> str:
    digest = hashlib.sha256()
    root = Path(package_dir)
    for path in sorted(root.rglob("*.py"), key=lambda item: item.relative_to(root).as_posix()):
        digest.update(path.relative_to(root).as_posix().encode("utf-8"))
        digest.update(b"\0")
        digest.update(path.read_bytes())
    return digest.hexdigest()


def _drop_stale_package(package_dir: Path | None = None) -> None:
    """Forget cached package modules after Hermes remounts updated plugin files.

    Hermes reloads ``plugin_api.py`` on a plugin update but leaves this plugin's own
    package in ``sys.modules``, so new routes would otherwise call the previous
    release's ``Service`` until Hermes restarts.
    """
    package = sys.modules.get(_PACKAGE_NAME)
    root = _PACKAGE_DIR if package_dir is None else Path(package_dir)
    if package is None or getattr(package, "SOURCE_STAMP", None) == _package_source_stamp(root):
        return
    previous_service = getattr(sys.modules.get(f"{_PACKAGE_NAME}.service"), "_SERVICE", None)
    if previous_service is not None:
        try:
            previous_service.cancel_sync()
            previous_service.stop_auto_sync_worker()
        except Exception:  # reload must continue even if the old worker is stuck
            logger.debug("Could not stop previous plugin service during reload", exc_info=True)
    for name in [
        name for name in list(sys.modules) if name == _PACKAGE_NAME or name.startswith(_PACKAGE_NAME + ".")
    ]:
        sys.modules.pop(name, None)


_drop_stale_package()

from fastapi import APIRouter, Body, Query
from fastapi.responses import JSONResponse, Response

from backloggd_games import librarian
from backloggd_games.errors import PluginError, error, short_reason
from backloggd_games.service import get_service

router = APIRouter()
logger = logging.getLogger(__name__)


async def _run(fn):
    try:
        return await asyncio.to_thread(fn)
    except PluginError as exc:
        return JSONResponse(status_code=exc.status, content=exc.to_payload())
    except OSError as exc:
        logger.exception("Plugin API route failed to access storage")
        failure = error("storage_error", status=500, reason=short_reason(exc))
        return JSONResponse(status_code=failure.status, content=failure.to_payload())
    except Exception:  # unexpected failures must still reach the UI
        logger.exception("Unhandled error in plugin API route")
        failure = error("unknown", status=500)
        return JSONResponse(status_code=failure.status, content=failure.to_payload())


def _csv_list(value: str) -> list[str]:
    return [item.strip() for item in (value or "").split(",") if item.strip()]


def _pipe_list(value: str) -> list[str]:
    return [item.strip() for item in (value or "").split("|") if item.strip()]


@router.get("/health")
async def health():
    return await _run(lambda: get_service().health())


@router.get("/config")
async def get_config():
    return await _run(lambda: get_service().get_config())


@router.put("/config")
async def put_config(body: dict = Body(default_factory=dict)):
    def apply():
        patch = body.get("patch") if isinstance(body, dict) else None
        if not isinstance(patch, dict):
            raise error("bad_request", status=400)
        return get_service().update_config(patch)

    return await _run(apply)


@router.post("/account/preview")
async def preview_account(body: dict = Body(default_factory=dict)):
    def run():
        value = body.get("value") if isinstance(body, dict) else None
        if not isinstance(value, str):
            raise error("bad_request", status=400)
        return get_service().preview_account(value)

    return await _run(run)


@router.post("/account")
async def set_account(body: dict = Body(default_factory=dict)):
    def run():
        value = body.get("value") if isinstance(body, dict) else None
        if not isinstance(value, str):
            raise error("bad_request", status=400)
        return get_service().set_account(value)

    return await _run(run)


@router.post("/client-locale")
async def client_locale(body: dict = Body(default_factory=dict)):
    def run():
        locale = body.get("locale") if isinstance(body, dict) else None
        if not isinstance(locale, str):
            raise error("bad_request", status=400)
        return get_service().set_client_locale(locale)

    return await _run(run)


@router.get("/auth")
async def auth_status():
    return await _run(lambda: get_service().auth_status())


@router.post("/auth/manual")
async def auth_manual(body: dict = Body(default_factory=dict)):
    def run():
        cookie = body.get("cookie") if isinstance(body, dict) else None
        if not isinstance(cookie, str):
            raise error("bad_request", status=400)
        return get_service().connect_manual(cookie)

    return await _run(run)


@router.post("/auth/browser")
async def auth_browser():
    return await _run(lambda: get_service().connect_browser())


@router.delete("/auth")
async def auth_disconnect():
    return await _run(lambda: get_service().disconnect_auth())


@router.get("/overview")
async def overview():
    return await _run(lambda: get_service().overview())


@router.get("/games")
async def games(
    section: str = "all",
    rating: int | None = None,
    favorites: bool = False,
    q: str = "",
    sort: str = "played",
    offset: int = 0,
    limit: int | None = None,
    seed: int = 0,
):
    params = {
        "section": section,
        "rating": rating,
        "favorites": favorites,
        "q": q,
        "sort": sort,
        "offset": offset,
        "limit": limit,
        "seed": seed,
    }
    return await _run(lambda: get_service().games(params))


@router.get("/games/{game_id}/log")
async def game_log(game_id: str):
    return await _run(lambda: get_service().current_log(game_id))


@router.get("/games/{game_id}")
async def game(game_id: str):
    return await _run(lambda: get_service().game(game_id))


@router.post("/writes")
async def write_game(body: dict = Body(default_factory=dict)):
    def run():
        if not isinstance(body, dict):
            raise error("bad_request", status=400)
        operation = body.get("operation")
        if not isinstance(operation, str) or not operation.strip():
            raise error("validation_error", status=400, field="operation")
        game_value = body.get("game")
        if game_value is not None and not isinstance(game_value, str):
            raise error("bad_request", status=400)
        fields = body.get("fields")
        if fields is not None and not isinstance(fields, dict):
            raise error("bad_request", status=400)
        slug = body.get("slug")
        game_id = body.get("gameId")
        if slug is not None and not isinstance(slug, str):
            raise error("bad_request", status=400)
        if game_id is not None and not isinstance(game_id, str):
            raise error("bad_request", status=400)
        if not (game_value or "").strip() and not (slug or "").strip() and not (game_id or "").strip():
            raise error("validation_error", status=400, field="game")
        return get_service().write(
            operation.strip(),
            game_value,
            fields,
            slug=slug,
            game_id=game_id,
        )

    return await _run(run)


@router.get("/pending")
async def pending_list():
    return await _run(lambda: get_service().list_pending())


@router.post("/pending/{pending_id}/approve")
async def pending_approve(pending_id: str):
    return await _run(lambda: get_service().approve_pending(pending_id))


@router.post("/pending/{pending_id}/reject")
async def pending_reject(pending_id: str):
    return await _run(lambda: get_service().reject_pending(pending_id))


@router.get("/similar/{game_id}")
async def similar(game_id: str, limit: int | None = None, min_score: int | None = None):
    return await _run(lambda: get_service().similar(game_id, limit=limit, min_score=min_score))


@router.get("/stats")
async def stats():
    return await _run(lambda: get_service().stats())


@router.get("/suggest")
async def suggest(
    source: str | None = None,
    limit: int | None = None,
    exclude: str = Query(""),
):
    return await _run(lambda: get_service().suggest(source=source, limit=limit, exclude=_csv_list(exclude)))


@router.get("/meta")
async def meta(slugs: str = Query("")):
    return await _run(lambda: get_service().meta(_csv_list(slugs)))


@router.get("/steam/status")
async def steam_status():
    return await _run(lambda: get_service().steam_status())


@router.get("/steam/game")
async def steam_game(
    title: str,
    appid: int | None = None,
    region: str | None = None,
    refresh: bool = False,
):
    return await _run(lambda: get_service().steam_game(title, appid=appid, region=region, refresh=refresh))


@router.get("/steam/prefetch")
async def steam_prefetch(titles: str = Query(""), limit: int = 8):
    return await _run(lambda: get_service().steam_prefetch(_pipe_list(titles), limit=limit))


@router.get("/hltb")
async def hltb(titles: str = Query("")):
    return await _run(lambda: get_service().hltb(_pipe_list(titles)))


@router.post("/sync")
async def start_sync():
    return await _run(lambda: get_service().start_sync())


@router.get("/sync/status")
async def sync_status():
    return await _run(lambda: get_service().sync_status())


@router.post("/sync/cancel")
async def cancel_sync():
    return await _run(lambda: get_service().cancel_sync())


@router.post("/cache/clear")
async def clear_cache(body: dict = Body(default_factory=dict)):
    def run():
        kind = body.get("kind") if isinstance(body, dict) else None
        if not isinstance(kind, str):
            raise error("bad_request", status=400)
        return get_service().clear_cache(kind)

    return await _run(run)


@router.get("/export")
async def export(format: str = "json"):
    def run():
        body, media, name = get_service().export(format)
        return Response(
            content=body,
            media_type=media,
            headers={"Content-Disposition": f'attachment; filename="{name}"'},
        )

    return await _run(run)


@router.get("/diagnostics")
async def diagnostics():
    return await _run(lambda: get_service().diagnostics())


@router.get("/history")
async def history():
    return await _run(lambda: get_service().history())


@router.put("/overlay/{game_id}")
async def save_overlay(game_id: str, body: dict = Body(default_factory=dict)):
    def run():
        if not isinstance(body, dict):
            raise error("bad_request", status=400)
        return {"personal": get_service().save_overlay(game_id, body)}

    return await _run(run)


@router.delete("/overlay/{game_id}")
async def delete_overlay(game_id: str):
    return await _run(lambda: get_service().delete_overlay(game_id))


@router.get("/trash")
async def trash():
    return await _run(lambda: get_service().trash())


@router.post("/trash/restore")
async def restore_trash(body: dict = Body(default_factory=dict)):
    def run():
        trash_id = body.get("id") if isinstance(body, dict) else None
        if not isinstance(trash_id, str):
            raise error("bad_request", status=400)
        return get_service().restore_trash(trash_id)

    return await _run(run)


@router.post("/trash/delete")
async def delete_trash(body: dict = Body(default_factory=dict)):
    def run():
        trash_id = body.get("id") if isinstance(body, dict) else None
        if not isinstance(trash_id, str):
            raise error("bad_request", status=400)
        return get_service().delete_trash(trash_id)

    return await _run(run)


@router.post("/import")
async def import_library(body: dict = Body(default_factory=dict)):
    def run():
        if not isinstance(body, dict):
            raise error("bad_request", status=400)
        preview = body.get("preview", False)
        if not isinstance(preview, bool):
            raise error("bad_request", status=400)
        return get_service().import_library(
            body.get("data"),
            format=body.get("format", "auto"),
            mode=body.get("mode", "merge"),
            preview=preview,
        )

    return await _run(run)


@router.get("/backups")
async def list_backups():
    return await _run(lambda: get_service().list_backups())


@router.post("/backups/restore")
async def restore_backup(body: dict = Body(default_factory=dict)):
    def run():
        name = body.get("name") if isinstance(body, dict) else None
        if not isinstance(name, str):
            raise error("bad_request", status=400)
        return get_service().restore_backup(name)

    return await _run(run)


@router.post("/backups/delete")
async def delete_backup(body: dict = Body(default_factory=dict)):
    def run():
        name = body.get("name") if isinstance(body, dict) else None
        if not isinstance(name, str):
            raise error("bad_request", status=400)
        return get_service().delete_backup(name)

    return await _run(run)


@router.get("/notifications/status")
async def notifications_status():
    return await _run(lambda: get_service().notifications_status())


@router.put("/notifications")
async def save_notifications(body: dict = Body(default_factory=dict)):
    return await _run(lambda: get_service().save_notifications(body))


@router.post("/notifications/test")
async def notifications_test(body: dict = Body(default_factory=dict)):
    def run():
        target = body.get("target") if isinstance(body, dict) else None
        if target is not None and not isinstance(target, str):
            raise error("bad_request", status=400)
        return get_service().notifications_test(target)

    return await _run(run)


@router.get("/profiles")
async def profiles_status():
    return await _run(lambda: get_service().profiles_status())


@router.post("/profiles/create")
async def create_profile():
    return await _run(lambda: get_service().create_librarian())


def _profile_name_from_body(body):
    if not isinstance(body, dict):
        raise error("bad_request", status=400)
    raw = body.get("name")
    if not isinstance(raw, str):
        raise error("validation_error", status=400, field="profile")
    name = librarian.normalize_profile_id(raw)
    if not librarian.is_valid_profile_id(name):
        raise error("validation_error", status=400, field="profile")
    return name


@router.put("/profiles/link")
async def link_profile(body: dict = Body(default_factory=dict)):
    def run():
        name = _profile_name_from_body(body)
        apply = body.get("apply", False)
        if not isinstance(apply, bool):
            raise error("bad_request", status=400)
        return get_service().link_profile(name, apply=apply)

    return await _run(run)


@router.post("/profiles/apply")
async def apply_librarian(body: dict = Body(default_factory=dict)):
    def run():
        name = _profile_name_from_body(body)
        return get_service().apply_librarian(name)

    return await _run(run)


@router.delete("/profiles/link")
async def unlink_profile():
    return await _run(lambda: get_service().unlink_profile())


@router.get("/wishlist.ics")
async def wishlist_ics():
    def run():
        text = get_service().wishlist_ics()
        return Response(
            content=text,
            media_type="text/calendar; charset=utf-8",
            headers={"Content-Disposition": 'attachment; filename="backloggd-wishlist.ics"'},
        )

    return await _run(run)
