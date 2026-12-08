"""Backloggd page parsing: usernames, profiles and (later) game lists."""

from __future__ import annotations

import html as html_lib
import re
import urllib.parse
from dataclasses import dataclass, field

from . import anubis
from .errors import error

BASE_URL = "https://backloggd.com"

USERNAME_RE = re.compile(r"^[A-Za-z0-9_-]{1,64}$")
PROFILE_PATH_RE = re.compile(r"^/u/([^/]+)/?")
PROFILE_HOSTS = frozenset({"backloggd.com", "www.backloggd.com"})

CARD_RE = re.compile(
    r'<div class="card[^"]*game-cover[^"]*"\s+game_id="(\d+)"([^>]*)>(.*?)'
    r'<div class="game-text-centered">([^<]*)</div>',
    re.DOTALL,
)
CARD_SLUG_RE = re.compile(r'href="/games/([^"/]+)/"')
CARD_COVER_RE = re.compile(r'src="([^"]+)"')
CARD_RATING_RE = re.compile(r'data-rating="(\d+)"')

TITLE_NAME_RE = re.compile(r"<title>\s*(.+?)(?:'|&#39;|’)s profile")
COUNT_RE = re.compile(r'data-count="([A-Za-z_]+)"[^>]*>\s*(\d+)')
IMG_TAG_RE = re.compile(r"<img\b[^>]*>", re.IGNORECASE)
SRC_RE = re.compile(r'src="([^"]+)"')
FAVORITES_START = 'id="profile-favorites"'
PRIVATE_RE = re.compile(r"(?is)profile is private|this (?:user|profile)[^<]{0,40}private")


@dataclass
class RawCard:
    id: str
    slug: str
    title: str
    rating: int | None = None
    cover: str | None = None

    @property
    def url(self) -> str:
        return f"{BASE_URL}/games/{self.slug}/"


@dataclass
class Profile:
    username: str
    display_name: str
    avatar: str | None
    counts: dict[str, int] = field(default_factory=dict)
    favorites: list[RawCard] = field(default_factory=list)


def parse_profile_input(value: str) -> str:
    """Accept a bare username, ``@name``, or a Backloggd profile URL."""
    raw = (value or "").strip()
    lowered = raw.lower()
    looks_like_url = "://" in raw or lowered.startswith(("backloggd.com", "www.backloggd.com"))
    if looks_like_url:
        candidate = raw if "://" in raw else f"https://{raw}"
        parts = urllib.parse.urlsplit(candidate)
        if (parts.hostname or "").lower() not in PROFILE_HOSTS:
            raise error("invalid_username", value=raw)
        match = PROFILE_PATH_RE.match(parts.path or "")
        if not match:
            raise error("invalid_username", value=raw)
        username = urllib.parse.unquote(match.group(1))
    elif raw:
        username = raw.lstrip("@")
    else:
        raise error("invalid_username", value=raw)
    if not USERNAME_RE.fullmatch(username or ""):
        raise error("invalid_username", value=raw)
    return username


def profile_url(username: str) -> str:
    return f"{BASE_URL}/u/{urllib.parse.quote(username)}/"


def _cards_in(html: str) -> list[RawCard]:
    cards: list[RawCard] = []
    for match in CARD_RE.finditer(html):
        game_id, attrs, body, title = match.groups()
        slug_match = CARD_SLUG_RE.search(body)
        if not slug_match:
            continue
        cover_match = CARD_COVER_RE.search(body)
        rating_match = CARD_RATING_RE.search(attrs) or CARD_RATING_RE.search(body)
        cards.append(
            RawCard(
                id=game_id,
                slug=slug_match.group(1),
                title=html_lib.unescape(title).strip(),
                rating=int(rating_match.group(1)) if rating_match else None,
                cover=cover_match.group(1) if cover_match else None,
            )
        )
    return cards


def parse_cards(html: str) -> list[RawCard]:
    return _cards_in(html or "")


def _display_name(html: str, fallback: str) -> str:
    match = TITLE_NAME_RE.search(html)
    if match:
        name = html_lib.unescape(match.group(1)).strip()
        if name:
            return name
    return fallback


def _avatar(html: str) -> str | None:
    for tag in IMG_TAG_RE.findall(html):
        if "avatar" not in tag.lower():
            continue
        src = SRC_RE.search(tag)
        if src:
            return html_lib.unescape(src.group(1))
    return None


def _favorites(html: str) -> list[RawCard]:
    start = html.find(FAVORITES_START)
    if start == -1:
        return []
    end = html.find('id="profile-', start + len(FAVORITES_START))
    segment = html[start:end] if end != -1 else html[start:]
    return _cards_in(segment)


def parse_profile(html: str, username: str) -> Profile:
    text = html or ""
    counts: dict[str, int] = {}
    for name, value in COUNT_RE.findall(text):
        counts[name.lower()] = int(value)
    return Profile(
        username=username,
        display_name=_display_name(text, username),
        avatar=_avatar(text),
        counts=counts,
        favorites=_favorites(text),
    )


def is_private(html: str) -> bool:
    return bool(PRIVATE_RE.search(html or ""))


def fetch_profile(client, username: str) -> Profile:
    url = profile_url(username)
    response = client.get(url)
    if response.status == 404:
        raise error("profile_not_found", status=404)
    if response.status >= 400:
        raise error("network_error", status=502)
    page = anubis.solve_page(client, url, response.text)
    if is_private(page):
        raise error("profile_private", status=403)
    profile = parse_profile(page, username)
    empty = profile.display_name == username and not profile.counts and profile.avatar is None
    if empty and TITLE_NAME_RE.search(page) is None:
        raise error("profile_not_found", status=404)
    return profile
