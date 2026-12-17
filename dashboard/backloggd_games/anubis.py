"""Solve Backloggd's Anubis SHA-256 proof-of-work challenge.

The site occasionally answers with a small challenge page instead of the
requested one. The challenge names a random string and a difficulty; the
answer is the first nonce whose ``sha256(random + nonce)`` hex digest starts
with ``difficulty`` zero nibbles. Posting that answer to the pass endpoint
leaves a cookie in the shared client, after which the original URL loads.
"""

from __future__ import annotations

import hashlib
import json
import re
import time
import urllib.parse
from dataclasses import dataclass

from .errors import error

CHALLENGE_RE = re.compile(r'id="anubis_challenge"[^>]*>(.*?)</script>', re.DOTALL)
PASS_PATH = "/.within.website/x/cmd/anubis/api/pass-challenge"
DEFAULT_MAX_ITERATIONS = 5_000_000


@dataclass
class Challenge:
    id: str
    random_data: str
    difficulty: int
    algorithm: str = "fast"


def parse_challenge(html: str) -> Challenge | None:
    """Extract the embedded challenge JSON, or ``None`` for ordinary pages."""
    match = CHALLENGE_RE.search(html or "")
    if not match:
        return None
    try:
        data = json.loads(match.group(1))
    except ValueError:
        return None
    body = data.get("challenge") if isinstance(data, dict) else None
    if not isinstance(body, dict):
        body = data if isinstance(data, dict) else {}
    rules = data.get("rules") if isinstance(data, dict) else None
    if not isinstance(rules, dict):
        rules = {}
    identifier = str(body.get("id") or "")
    random_data = str(body.get("randomData") or body.get("random_data") or "")
    if not identifier or not random_data:
        return None
    try:
        difficulty = int(rules.get("difficulty", data.get("difficulty", 0)))
    except (TypeError, ValueError):
        difficulty = 0
    algorithm = str(rules.get("algorithm") or data.get("algorithm") or "fast")
    return Challenge(identifier, random_data, max(0, difficulty), algorithm)


def is_challenge(html: str) -> bool:
    return parse_challenge(html) is not None


def solve(challenge: Challenge, max_iterations: int = DEFAULT_MAX_ITERATIONS) -> tuple[int, str]:
    """Return ``(nonce, digest)`` whose digest has the required zero nibbles."""
    prefix = "0" * challenge.difficulty
    seed = challenge.random_data
    for nonce in range(max_iterations):
        digest = hashlib.sha256((seed + str(nonce)).encode()).hexdigest()
        if digest.startswith(prefix):
            return nonce, digest
    raise error("anubis_failed", status=502)


def pass_url(
    base_url: str, challenge: Challenge, nonce: int, digest: str, redir: str, elapsed_ms: int
) -> str:
    query = urllib.parse.urlencode(
        {
            "id": challenge.id,
            "nonce": nonce,
            "redir": redir,
            "elapsedTime": elapsed_ms,
            "response": digest,
        }
    )
    return f"{base_url.rstrip('/')}{PASS_PATH}?{query}"


def solve_page(client, url: str, html: str) -> str:
    """Solve the challenge in ``html`` and return the real page for ``url``."""
    challenge = parse_challenge(html)
    if challenge is None:
        return html
    started = time.monotonic()
    nonce, digest = solve(challenge)
    elapsed_ms = int((time.monotonic() - started) * 1000)
    parts = urllib.parse.urlsplit(url)
    base_url = f"{parts.scheme}://{parts.netloc}"
    client.get(pass_url(base_url, challenge, nonce, digest, url, elapsed_ms))
    page = client.get(url)
    if is_challenge(page.text):
        raise error("anubis_failed", status=502)
    if page.status >= 400:
        raise error("network_error", status=502)
    return page.text
