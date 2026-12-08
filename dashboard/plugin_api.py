"""HTTP API for the hermes-backloggd plugin, mounted at /api/plugins/hermes-backloggd."""

from __future__ import annotations

import asyncio
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from fastapi import APIRouter, Body, Query
from fastapi.responses import JSONResponse, Response

from backloggd_games.errors import PluginError, error
from backloggd_games.service import get_service

router = APIRouter()


async def _run(fn):
    try:
        return await asyncio.to_thread(fn)
    except PluginError as exc:
        return JSONResponse(status_code=exc.status, content=exc.to_payload())
    except Exception:  # noqa: BLE001 - unexpected failures must still reach the UI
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


@router.get("/games/{game_id}")
async def game(game_id: str):
    return await _run(lambda: get_service().game(game_id))


@router.get("/similar/{game_id}")
async def similar(game_id: str, limit: int | None = None, min_score: int | None = None):
    return await _run(lambda: get_service().similar(game_id, limit=limit, min_score=min_score))


@router.get("/stats")
async def stats():
    return await _run(lambda: get_service().stats())


@router.get("/suggest")
async def suggest(source: str | None = None, limit: int | None = None):
    return await _run(lambda: get_service().suggest(source=source, limit=limit))


@router.get("/meta")
async def meta(slugs: str = Query("")):
    return await _run(lambda: get_service().meta(_csv_list(slugs)))


@router.get("/steam/status")
async def steam_status():
    return await _run(lambda: get_service().steam_status())


@router.get("/steam/game")
async def steam_game(title: str, appid: int | None = None, region: str | None = None):
    return await _run(lambda: get_service().steam_game(title, appid=appid, region=region))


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
