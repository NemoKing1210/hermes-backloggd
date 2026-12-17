"""Backloggd session parsing and the authenticated session manager."""

from __future__ import annotations

import html as html_lib
import os
import re
import urllib.parse
import uuid
from datetime import UTC, datetime
from pathlib import Path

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
    has_marker = bool(username or has_sign_out or (user_id is not None and not has_sign_in))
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


BASE_URL = "https://backloggd.com"


def _now_iso() -> str:
    return datetime.now(UTC).isoformat()


class AuthManager:
    """Session metadata in ``session.json`` plus cookies in ``auth-cookies.txt``."""

    def __init__(
        self,
        data_dir,
        *,
        client_factory=None,
        browser_loader=None,
        delay_getter=None,
        browser_available_getter=None,
    ):
        from .storage import JsonStore

        self.data_dir = Path(data_dir)
        self.data_dir.mkdir(parents=True, exist_ok=True)
        self.session_path = self.data_dir / "session.json"
        self.cookies_path = self.data_dir / "auth-cookies.txt"
        self._store = JsonStore(self.session_path)
        self._client_factory = client_factory
        self._browser_loader = browser_loader
        self._delay_getter = delay_getter
        self._browser_available_getter = browser_available_getter
        self._client = None

    def _new_client(self, path=None):
        if self._client_factory is not None:
            return self._client_factory()
        from .http import HttpClient

        delay_getter = self._delay_getter
        return HttpClient(path or self.cookies_path, delay_getter=delay_getter)

    def client(self):
        if self._client is None:
            self._client = self._new_client()
        return self._client

    def _read_session(self) -> dict | None:
        raw = self._store.read(None)
        return raw if isinstance(raw, dict) else None

    def _write_session(self, session: dict) -> None:
        from .storage import write_json_atomic

        write_json_atomic(self.session_path, session)
        try:
            os.chmod(self.session_path, 0o600)
        except OSError:
            pass

    def _empty_status(self, browser_available: bool) -> dict:
        return {
            "connected": False,
            "source": None,
            "username": "",
            "user_id": None,
            "connected_at": None,
            "last_validated_at": None,
            "browserAvailable": browser_available,
        }

    def _complete(self, session: dict | None) -> bool:
        if not isinstance(session, dict):
            return False
        user_id = session.get("user_id")
        if not (
            isinstance(user_id, int)
            and not isinstance(user_id, bool)
            and user_id > 0
            and isinstance(session.get("csrf_token"), str)
            and bool(session.get("csrf_token"))
        ):
            return False
        try:
            return self.cookies_path.exists() and self.cookies_path.stat().st_size > 0
        except OSError:
            return False

    def status(self) -> dict:
        if self._browser_available_getter is not None:
            try:
                browser_available = bool(self._browser_available_getter())
            except Exception:  # noqa: BLE001 - capability probe must not break auth status
                browser_available = False
        else:
            browser_available = self._browser_loader is not None
        session = self._read_session()
        if not isinstance(session, dict):
            return self._empty_status(browser_available)
        connected = self._complete(session)
        return {
            "connected": connected,
            "source": session.get("source") if connected else None,
            "username": session.get("username", "") if connected else "",
            "user_id": session.get("user_id") if connected else None,
            "connected_at": session.get("connected_at") if connected else None,
            "last_validated_at": session.get("last_validated_at") if connected else None,
            "browserAvailable": browser_available,
        }

    def require_session(self) -> dict:
        if not self.session_path.exists():
            raise error("auth_required", status=400)
        session = self._read_session()
        if not self._complete(session):
            raise error("auth_expired", status=401)
        return dict(session)

    def _validate_and_store(self, cookie_header: str, source: str) -> dict:
        cookies = parse_cookie_header(cookie_header)
        self.data_dir.mkdir(parents=True, exist_ok=True)
        temp_path = self.data_dir / f".auth-cookies-{uuid.uuid4().hex}.tmp"
        client = self._new_client(temp_path)
        try:
            for name, value in cookies.items():
                client.add_cookie(name, value)
            response = client.get(BASE_URL + "/")
            if response.status >= 400:
                raise error("auth_invalid", status=401)
            parsed = parse_logged_in_page(response.text)
            if not parsed["logged_in"] or not parsed["user_id"] or not parsed["csrf_token"]:
                raise error("auth_invalid", status=401)
            if not temp_path.exists() or temp_path.stat().st_size == 0:
                temp_path.write_text("# managed by AuthManager\n", encoding="utf-8")
            os.replace(temp_path, self.cookies_path)
            try:
                os.chmod(self.cookies_path, 0o600)
            except OSError:
                pass
            now = _now_iso()
            session = {
                "version": 1,
                "source": source,
                "username": parsed["username"],
                "user_id": parsed["user_id"],
                "csrf_token": parsed["csrf_token"],
                "connected_at": now,
                "last_validated_at": now,
            }
            self._write_session(session)
            self._client = None
            return self.status()
        except Exception:
            try:
                if temp_path.exists():
                    temp_path.unlink()
            except OSError:
                pass
            raise

    def connect_manual(self, cookie_header: str) -> dict:
        return self._validate_and_store(cookie_header, "manual")

    def connect_browser(self) -> dict:
        if self._browser_loader is None:
            raise error("browser_unavailable", status=503)
        header = self._browser_loader()
        return self._validate_and_store(header, "browser")

    def disconnect(self) -> dict:
        for path in (self.session_path, self.cookies_path):
            try:
                if path.exists():
                    path.unlink()
            except OSError:
                pass
        self._client = None
        return self.status()

    def refresh_csrf(self) -> str:
        session = self.require_session()
        response = self.client().get(BASE_URL + "/")
        if response.status >= 400:
            raise error("auth_expired", status=401)
        parsed = parse_logged_in_page(response.text)
        if not parsed["logged_in"] or not parsed["csrf_token"]:
            raise error("auth_expired", status=401)
        if parsed.get("user_id") != session.get("user_id"):
            raise error("auth_mismatch", status=409)
        session["csrf_token"] = parsed["csrf_token"]
        session["last_validated_at"] = _now_iso()
        self._write_session(session)
        return parsed["csrf_token"]

    def user_id(self) -> int:
        return int(self.require_session()["user_id"])

    def username(self) -> str:
        return str(self.require_session().get("username") or "")


__all__ = ["BASE_URL", "AuthManager", "parse_cookie_header", "parse_logged_in_page"]
