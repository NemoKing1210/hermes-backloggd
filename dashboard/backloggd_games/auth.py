"""Backloggd session parsing and the authenticated session manager."""

from __future__ import annotations

import html as html_lib
import re
import urllib.parse

from .errors import error

CSRF_META_RE = re.compile(
    r'<meta\b[^>]*\bname=["\']csrf-token["\'][^>]*\bcontent=["\']([^"\']+)["\']'
    r'|<meta\b[^>]*\bcontent=["\']([^"\']+)["\'][^>]*\bname=["\']csrf-token["\']',
    re.IGNORECASE,
)
AUTH_TOKEN_INPUT_RE = re.compile(
    r'<input\b[^>]*\bname=["\']authenticity_token["\'][^>]*\bvalue=["\']([^"\']*)["\']'
    r'|<input\b[^>]*\bvalue=["\']([^"\']*)["\'][^>]*\bname=["\']authenticity_token["\']',
    re.IGNORECASE,
)
USER_ID_RE = re.compile(
    r'\b(?:user_id|data-user-id)=["\'](\d+)["\']',
    re.IGNORECASE,
)
PROFILE_LINK_RE = re.compile(
    r'<a\b[^>]*\bhref=["\']/u/([^/"\'?#]+)/?["\'][^>]*>',
    re.IGNORECASE,
)
NAV_SECTION_RE = re.compile(
    r'<[^>]+\bid=["\'](?:profile-li|mobile-user-nav)["\'][^>]*>(.*?)</(?:div|nav|li)>'
    r'|<a\b[^>]*\bclass=["\'][^"\']*\bdropdown-item\b[^"\']*["\'][^>]*\bhref=["\']/u/([^/"\'?#]+)/?["\'][^>]*>',
    re.IGNORECASE | re.DOTALL,
)
SIGN_IN_RE = re.compile(r'href=["\'][^"\']*sign_in[^"\']*["\']', re.IGNORECASE)
SIGN_OUT_RE = re.compile(r'href=["\'][^"\']*sign_out[^"\']*["\']', re.IGNORECASE)
COOKIE_NAME_RE = re.compile(r"^[A-Za-z0-9_.-]+$")
RESERVED_PROFILE_SEGMENTS = frozenset({"games", "users", "search"})


def _first_group(match) -> str:
    if not match:
        return ""
    for group in match.groups():
        if group is not None:
            return group
    return ""


def _csrf_token(html: str) -> str:
    match = CSRF_META_RE.search(html)
    if match:
        return html_lib.unescape(_first_group(match)).strip()
    match = AUTH_TOKEN_INPUT_RE.search(html)
    if match:
        return html_lib.unescape(_first_group(match)).strip()
    return ""


def _user_id(html: str) -> int | None:
    match = USER_ID_RE.search(html)
    if not match:
        return None
    try:
        value = int(match.group(1))
    except (TypeError, ValueError):
        return None
    return value if value > 0 else None


def _username_from_nav(html: str) -> str:
    for match in NAV_SECTION_RE.finditer(html):
        segment = match.group(1) or ""
        if match.group(2):
            raw = match.group(2)
            return _clean_username(raw)
        link = PROFILE_LINK_RE.search(segment)
        if link:
            name = _clean_username(link.group(1))
            if name:
                return name
    return ""


def _clean_username(raw: str) -> str:
    name = urllib.parse.unquote(html_lib.unescape(raw or "")).strip()
    if not name or name.lower() in RESERVED_PROFILE_SEGMENTS:
        return ""
    return name


def _username_fallback(html: str) -> str:
    for match in PROFILE_LINK_RE.finditer(html):
        name = _clean_username(match.group(1))
        if name:
            return name
    return ""


def parse_logged_in_page(html: str) -> dict:
    text = html or ""
    csrf_token = _csrf_token(text)
    user_id = _user_id(text)
    username = _username_from_nav(text) or _username_fallback(text)
    has_sign_out = bool(SIGN_OUT_RE.search(text))
    has_sign_in = bool(SIGN_IN_RE.search(text))
    has_marker = bool(user_id is not None or username or has_sign_out)
    logged_in = bool(csrf_token and has_marker and not (has_sign_in and not has_marker))
    return {
        "logged_in": logged_in,
        "username": username,
        "user_id": user_id,
        "csrf_token": csrf_token,
    }


def parse_cookie_header(value: str) -> dict[str, str]:
    text = (value or "").strip()
    if text.lower().startswith("cookie:"):
        text = text.split(":", 1)[1].strip()
    if not text:
        raise error("auth_invalid", status=401)
    cookies: dict[str, str] = {}
    for part in text.split(";"):
        item = part.strip()
        if not item:
            continue
        if "=" not in item:
            raise error("auth_invalid", status=401)
        name, raw_value = item.split("=", 1)
        name = name.strip()
        if not name or name.startswith("$") or not COOKIE_NAME_RE.fullmatch(name):
            if name.startswith("$"):
                continue
            raise error("auth_invalid", status=401)
        cookies[name] = raw_value.strip()
    if not cookies:
        raise error("auth_invalid", status=401)
    return cookies


__all__ = ["parse_cookie_header", "parse_logged_in_page"]
