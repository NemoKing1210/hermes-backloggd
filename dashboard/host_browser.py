"""Host adapter that reads Backloggd cookies from Hermes' CDP browser session.

Lives outside the stdlib-only ``backloggd_games`` package because it lazily
imports Hermes runtime modules. Missing modules or CDP failures map to
structured ``browser_unavailable`` errors; secrets are never echoed.
"""

from __future__ import annotations

import asyncio
import time

from backloggd_games.errors import PluginError, error


def _cookie_domain_matches(cookie_domain: str, domain: str) -> bool:
    host = (cookie_domain or "").strip().lower().lstrip(".")
    base = (domain or "").strip().lower().lstrip(".")
    if not host or not base:
        return False
    return host == base or host.endswith("." + base)


def filter_cookie_header(cookies: list[dict], domain: str = "backloggd.com", now: float | None = None) -> str:
    """Join matching unexpired cookies as a ``name=value; ...`` header."""
    moment = time.time() if now is None else float(now)
    parts: list[str] = []
    for item in cookies or []:
        if not isinstance(item, dict):
            continue
        name = item.get("name")
        value = item.get("value")
        if not isinstance(name, str) or not name or not isinstance(value, str):
            continue
        if not _cookie_domain_matches(str(item.get("domain") or ""), domain):
            continue
        expires = item.get("expires")
        if (
            isinstance(expires, (int, float))
            and not isinstance(expires, bool)
            and expires > 0
            and expires < moment
        ):
            continue
        parts.append(f"{name}={value}")
    return "; ".join(parts)


def _resolve_endpoint(cdp) -> str:
    try:
        from browser.session_cdp import get_cdp_override

        endpoint = (get_cdp_override() or "").strip()
        if endpoint:
            return endpoint
        from browser import session as browser_session

        for info in reversed(list(getattr(browser_session, "_active_sessions", {}).values())):
            url = str((info or {}).get("cdp_url") or "").strip()
            if url:
                return url
    except Exception as exc:
        raise error("browser_unavailable", status=503) from exc
    del cdp
    raise error("browser_unavailable", status=503)


def _hermes_cdp_call(method: str, params: dict) -> dict:
    try:
        from tools import browser_cdp_tool as cdp

        endpoint = _resolve_endpoint(cdp)
        call = cdp._cdp_call(endpoint, method, params, None, 10.0)
        runner = getattr(cdp, "_run_async", None)
        result = runner(call) if callable(runner) else asyncio.run(call)
        return result if isinstance(result, dict) else {}
    except PluginError:
        raise
    except Exception as exc:
        raise error("browser_unavailable", status=503) from exc


def _all_cookies() -> list[dict]:
    result = _hermes_cdp_call("Network.getAllCookies", {})
    cookies = result.get("cookies")
    return cookies if isinstance(cookies, list) else []


def read_backloggd_cookie_header() -> str:
    header = filter_cookie_header(_all_cookies())
    if not header:
        raise error("browser_no_session", status=404)
    return header


def available() -> bool:
    """Whether Hermes' browser/CDP modules are importable in this process."""
    try:
        from browser.session_cdp import get_cdp_override  # noqa: F401
        from tools import browser_cdp_tool  # noqa: F401
    except Exception:  # noqa: BLE001 - unavailable outside Hermes
        return False
    return True


__all__ = ["available", "filter_cookie_header", "read_backloggd_cookie_header"]
