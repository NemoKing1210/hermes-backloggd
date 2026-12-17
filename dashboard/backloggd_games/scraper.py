"""Backloggd page parsing: usernames, profiles and (later) game lists."""

from __future__ import annotations

import html as html_lib
import re
import time
import urllib.parse
from dataclasses import dataclass, field

from . import anubis
from .constants import STATUS_LISTS
from .errors import error

BASE_URL = "https://backloggd.com"
PAGE_SIZE = 40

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
MAIN_HEADER_RE = re.compile(r'class="[^"]*main-header[^"]*"[^>]*>\s*([^<]+?)\s*</h3>')
STATS_START = 'id="profile-stats"'
STAT_ROW_RE = re.compile(r"<h1[^>]*>\s*([\d,]+)\s*</h1>.*?<h4[^>]*>\s*([^<]+?)\s*</h4>", re.DOTALL)
STAT_LABELS = {
    "games played": "played",
    "games backloggd": "backlog",
    "games wishlisted": "wishlist",
    "games playing": "playing",
}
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


def _user_games_url(username: str, tail: str, page: int) -> str:
    url = f"{BASE_URL}/u/{urllib.parse.quote(username)}/games/{tail}"
    return f"{url}?page={page}" if page > 1 else url


def list_url(username: str, list_name: str, page: int = 1) -> str:
    """URL of one page of a user's list; status lists sit under ``played``."""
    if list_name in STATUS_LISTS and list_name != "played":
        tail = f"played/game_status:{list_name}/"
    else:
        tail = f"{list_name}/"
    return _user_games_url(username, tail, page)


def order_url(username: str, page: int = 1) -> str:
    return _user_games_url(username, "played/by/last_played/", page)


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
                rating=max(1, min(10, int(rating_match.group(1)))) if rating_match else None,
                cover=cover_match.group(1) if cover_match else None,
            )
        )
    return cards


def parse_cards(html: str) -> list[RawCard]:
    return _cards_in(html or "")


def _display_name(html: str, fallback: str) -> str:
    for pattern in (MAIN_HEADER_RE, TITLE_NAME_RE):
        match = pattern.search(html)
        if match:
            name = html_lib.unescape(match.group(1)).strip()
            if name:
                return name
    return fallback


def _avatar(html: str) -> str | None:
    start = html.find('id="profile-header"')
    if start != -1:
        tag = IMG_TAG_RE.search(html, start)
        if tag:
            src = SRC_RE.search(tag.group(0))
            if src:
                return html_lib.unescape(src.group(1))
    for tag in IMG_TAG_RE.findall(html):
        if "avatar" in tag.lower():
            src = SRC_RE.search(tag)
            if src:
                return html_lib.unescape(src.group(1))
    return None


def _counts(html: str) -> dict[str, int]:
    counts: dict[str, int] = {}
    for name, value in COUNT_RE.findall(html):
        counts[name.lower()] = int(value)
    if counts:
        return counts
    start = html.find(STATS_START)
    if start == -1:
        return counts
    end = html.find('id="profile-', start + len(STATS_START))
    segment = html[start:end] if end != -1 else html[start:]
    for value, label in STAT_ROW_RE.findall(segment):
        key = STAT_LABELS.get(" ".join(label.lower().split()))
        if key and key not in counts:
            counts[key] = int(value.replace(",", ""))
    if "played" in counts:
        counts.setdefault("total", counts["played"])
    return counts


def _favorites(html: str) -> list[RawCard]:
    start = html.find(FAVORITES_START)
    if start == -1:
        return []
    end = html.find('id="profile-', start + len(FAVORITES_START))
    segment = html[start:end] if end != -1 else html[start:]
    return _cards_in(segment)


def parse_profile(html: str, username: str) -> Profile:
    text = html or ""
    return Profile(
        username=username,
        display_name=_display_name(text, username),
        avatar=_avatar(text),
        counts=_counts(text),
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


def has_next_page(html: str, card_count: int) -> bool:
    """A full page of cards means the site has more pages to offer."""
    return card_count >= PAGE_SIZE


def fetch_list(
    client,
    username: str,
    list_name: str,
    *,
    max_pages: int = 20,
    delay_ms: int = 500,
    on_page=None,
    cancelled=None,
    sleep=time.sleep,
) -> list[RawCard]:
    """Collect every card of a list, page by page, without duplicates."""
    games: list[RawCard] = []
    seen: set[str] = set()
    for page in range(1, max_pages + 1):
        if cancelled is not None and cancelled():
            raise error("sync_cancelled")
        url = list_url(username, list_name, page)
        response = client.get(url)
        if response.status >= 400:
            raise error("network_error", status=502)
        cards = parse_cards(anubis.solve_page(client, url, response.text))
        fresh = [card for card in cards if card.id not in seen]
        for card in fresh:
            seen.add(card.id)
            games.append(card)
        if on_page is not None:
            on_page({"list": list_name, "page": page, "games": len(games)})
        if not has_next_page("", len(cards)) or not fresh or page == max_pages:
            break
        if delay_ms:
            sleep(delay_ms / 1000)
    return games
