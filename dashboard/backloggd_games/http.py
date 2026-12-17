"""Small stdlib HTTP client: cookies on disk, retries, response size limits."""

from __future__ import annotations

import http.client
import http.cookiejar
import os
import random
import tempfile
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import dataclass, field
from http.cookies import SimpleCookie
from pathlib import Path

from .errors import error
from .storage import file_lock

USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
)
ACCEPT_LANGUAGE = "en-US,en;q=0.9"
RETRY_STATUSES = frozenset({429, 500, 502, 503, 504})
MAX_REDIRECTS = 3


@dataclass
class Response:
    status: int
    url: str
    text: str
    headers: dict[str, str] = field(default_factory=dict)
    set_cookies: list[str] = field(default_factory=list)


class _CappedRedirects(urllib.request.HTTPRedirectHandler):
    max_redirections = MAX_REDIRECTS


def _lower_headers(headers) -> dict[str, str]:
    if headers is None:
        return {}
    items = headers.items() if hasattr(headers, "items") else headers
    return {str(key).lower(): str(value) for key, value in items}


def _set_cookie_values(headers) -> list[str]:
    if headers is None:
        return []
    get_all = getattr(headers, "get_all", None)
    if callable(get_all):
        return [str(value) for value in (get_all("set-cookie") or []) if value]
    if hasattr(headers, "get"):
        value = headers.get("set-cookie")
        if value:
            return [str(value)]
    return []


class HttpClient:
    """Cookie-aware GET/POST with bounded retries and body size."""

    def __init__(
        self,
        cookie_path: Path,
        *,
        timeout: float = 30.0,
        delay: float = 0.5,
        max_bytes: int = 8 * 1024 * 1024,
        retries: int = 3,
        opener=None,
        sleep=time.sleep,
        delay_getter=None,
    ):
        self.cookie_path = Path(cookie_path)
        self.timeout = timeout
        self.delay = delay
        self._delay_getter = delay_getter
        if delay_getter is not None:
            try:
                self.delay = max(0.0, float(delay_getter()))
            except (TypeError, ValueError):
                pass
        self.max_bytes = max_bytes
        self.retries = max(1, retries)
        self._sleep = sleep
        self._lock = threading.RLock()
        self._jar = http.cookiejar.LWPCookieJar(str(self.cookie_path))
        if self.cookie_path.exists():
            try:
                self._jar.load(ignore_discard=True, ignore_expires=True)
            except (OSError, http.cookiejar.LoadError):
                self._jar = http.cookiejar.LWPCookieJar(str(self.cookie_path))
        self._opener = opener or urllib.request.build_opener(
            urllib.request.HTTPCookieProcessor(self._jar), _CappedRedirects()
        )
        self._last_request: float | None = None

    # -- public API ---------------------------------------------------------

    def get(self, url: str, headers: dict | None = None) -> Response:
        with self._lock:
            return self._request("GET", url, headers=headers)

    def post(self, url: str, data: dict | str, headers: dict | None = None) -> Response:
        with self._lock:
            return self._request("POST", url, data=data, headers=headers)

    def delete(self, url: str, headers: dict | None = None) -> Response:
        with self._lock:
            return self._request("DELETE", url, headers=headers)

    def add_cookie(
        self,
        name: str,
        value: str,
        *,
        domain: str = ".backloggd.com",
        path: str = "/",
        secure: bool = True,
    ) -> None:
        cookie = http.cookiejar.Cookie(
            version=0,
            name=name,
            value=value,
            port=None,
            port_specified=False,
            domain=domain,
            domain_specified=True,
            domain_initial_dot=domain.startswith("."),
            path=path or "/",
            path_specified=True,
            secure=bool(secure),
            expires=None,
            discard=False,
            comment=None,
            comment_url=None,
            rest={},
            rfc2109=False,
        )
        with self._lock:
            self._jar.set_cookie(cookie)
            self._save_cookies()

    def close(self) -> None:
        with self._lock:
            self._save_cookies()

    # -- internals ----------------------------------------------------------

    def _headers(self, extra: dict | None) -> dict[str, str]:
        merged = {
            "user-agent": USER_AGENT,
            "accept-language": ACCEPT_LANGUAGE,
            "accept": "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
        }
        merged.update(_lower_headers(extra))
        return merged

    def _pace(self) -> None:
        delay = self.delay
        if self._delay_getter is not None:
            try:
                delay = max(0.0, float(self._delay_getter()))
            except (TypeError, ValueError):
                delay = self.delay
        if self._last_request is not None and delay > 0:
            waited = time.monotonic() - self._last_request
            remaining = delay - waited
            if remaining > 0:
                self._sleep(remaining)
        self._last_request = time.monotonic()

    def _request(self, method: str, url: str, data: dict | None = None, headers=None) -> Response:
        body = None
        request_headers = self._headers(headers)
        if isinstance(data, str):
            body = data.encode("utf-8")
            request_headers.setdefault("content-type", "application/json")
        elif data is not None:
            body = urllib.parse.urlencode(data).encode("utf-8")
            request_headers["content-type"] = "application/x-www-form-urlencoded"
        last_status = 0
        idempotent = method in ("GET", "HEAD")
        attempts = self.retries if idempotent else 1
        for attempt in range(attempts):
            self._pace()
            request = urllib.request.Request(url, data=body, headers=request_headers, method=method)
            try:
                raw = self._opener.open(request, timeout=self.timeout)
            except urllib.error.HTTPError as exc:
                response = self._from_http_error(exc)
                if not idempotent:
                    return response
                if response.status not in RETRY_STATUSES or attempt == attempts - 1:
                    if response.status in RETRY_STATUSES:
                        raise error("network_error", status=502) from exc
                    return response
                last_status = response.status
                self._sleep(self._retry_delay(attempt, response.headers))
                continue
            except (urllib.error.URLError, OSError, http.client.HTTPException) as exc:
                if attempt == attempts - 1:
                    raise error("network_error") from exc
                self._sleep(self._retry_delay(attempt, {}))
                continue
            response = self._from_result(raw, url)
            self._collect_cookies(response)
            self._save_cookies()
            if idempotent and response.status in RETRY_STATUSES and attempt < attempts - 1:
                last_status = response.status
                self._sleep(self._retry_delay(attempt, response.headers))
                continue
            if idempotent and response.status in RETRY_STATUSES:
                last_status = response.status
                raise error("network_error", status=502)
            return response
        raise error("network_error", status=last_status or 502)

    def _from_http_error(self, exc: urllib.error.HTTPError) -> Response:
        try:
            raw = exc.read(self.max_bytes + 1) or b""
        except (OSError, http.client.HTTPException):
            raw = b""
        text = raw.decode("utf-8", errors="replace")
        return Response(
            exc.code,
            exc.geturl(),
            text,
            _lower_headers(exc.headers),
            _set_cookie_values(exc.headers),
        )

    def _from_result(self, raw, url: str) -> Response:
        if isinstance(raw, Response):
            self._check_size(raw.text)
            return raw
        status = getattr(raw, "status", None) or raw.getcode()
        raw_headers = getattr(raw, "headers", None)
        headers = _lower_headers(raw_headers)
        try:
            payload = raw.read(self.max_bytes + 1) or b""
        except (OSError, http.client.HTTPException) as exc:
            raise error("network_error") from exc
        if len(payload) > self.max_bytes:
            raise error("response_too_large")
        charset = None
        if "charset=" in headers.get("content-type", ""):
            charset = headers["content-type"].split("charset=", 1)[1].split(";")[0].strip().strip("\"'")
        try:
            text = payload.decode(charset or "utf-8", errors="replace")
        except LookupError:
            text = payload.decode("utf-8", errors="replace")
        return Response(
            status,
            getattr(raw, "url", url) or url,
            text,
            headers,
            _set_cookie_values(raw_headers),
        )

    def _check_size(self, text: str) -> None:
        if len(text.encode("utf-8", errors="replace")) > self.max_bytes:
            raise error("response_too_large")

    def _retry_delay(self, attempt: int, headers: dict[str, str]) -> float:
        retry_after = headers.get("retry-after")
        if retry_after:
            try:
                return min(30.0, max(0.0, float(retry_after)))
            except ValueError:
                pass
        return min(2.0**attempt, 8.0) + random.uniform(0, 0.5)

    def _collect_cookies(self, response: Response) -> None:
        raws = list(response.set_cookies or [])
        if not raws:
            raw = response.headers.get("set-cookie")
            if raw:
                raws = [raw]
        if not raws:
            return
        host = urllib.parse.urlsplit(response.url).hostname or ""
        for raw in raws:
            parsed = SimpleCookie()
            try:
                parsed.load(raw)
            except Exception:  # noqa: BLE001, S112 - malformed cookies must not break a page fetch
                continue
            for name, morsel in parsed.items():
                cookie = http.cookiejar.Cookie(
                    version=0,
                    name=name,
                    value=morsel.value,
                    port=None,
                    port_specified=False,
                    domain=host,
                    domain_specified=False,
                    domain_initial_dot=False,
                    path=morsel["path"] or "/",
                    path_specified=bool(morsel["path"]),
                    secure=bool(morsel["secure"]),
                    expires=None,
                    discard=True,
                    comment=None,
                    comment_url=None,
                    rest={},
                    rfc2109=False,
                )
                self._jar.set_cookie(cookie)

    def _save_cookies(self) -> None:
        if not len(self._jar):
            return
        self.cookie_path.parent.mkdir(parents=True, exist_ok=True)
        fd, tmp_name = tempfile.mkstemp(
            prefix=f".{self.cookie_path.name}.", suffix=".tmp", dir=str(self.cookie_path.parent)
        )
        try:
            os.close(fd)
            with file_lock(self.cookie_path):
                self._jar.save(tmp_name, ignore_discard=True, ignore_expires=True)
                try:
                    os.chmod(tmp_name, 0o600)
                except OSError:
                    pass
                os.replace(tmp_name, self.cookie_path)
        except OSError:
            try:
                os.unlink(tmp_name)
            except OSError:
                pass
