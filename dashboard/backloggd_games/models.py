"""Serializable domain models shared by the sync engine, API and tests."""

from __future__ import annotations

import math
from dataclasses import asdict, dataclass, field


@dataclass
class Account:
    username: str = ""
    display_name: str = ""
    avatar: str = ""


@dataclass
class Game:
    id: str
    title: str
    url: str = ""
    cover: str | None = None
    rating: int | None = None
    favorite: bool = False
    statuses: list[str] = field(default_factory=list)
    lists: list[str] = field(default_factory=list)
    played_rank: int | None = None
    tokens: list[str] = field(default_factory=list)
    franchise: str = ""
    hay: str = ""

    @property
    def slug(self) -> str:
        if not self.url:
            return ""
        return self.url.rstrip("/").rsplit("/", 1)[-1]


@dataclass
class Library:
    account: Account = field(default_factory=Account)
    games: dict[str, Game] = field(default_factory=dict)
    favorites: list[str] = field(default_factory=list)
    counts: dict[str, int] = field(default_factory=dict)
    synced_at: str = ""
    version: int = 1

    def to_dict(self) -> dict:
        return {
            "version": self.version,
            "account": asdict(self.account),
            "games": {slug: asdict(game) for slug, game in self.games.items()},
            "favorites": list(self.favorites),
            "counts": dict(self.counts),
            "synced_at": self.synced_at,
        }

    @classmethod
    def from_dict(cls, raw) -> Library:
        data = raw if isinstance(raw, dict) else {}
        games: dict[str, Game] = {}
        for slug, payload in _as_dict(data.get("games")).items():
            game = _game(payload)
            if game is not None:
                games[str(slug)] = game
        counts = {}
        for key, value in _as_dict(data.get("counts")).items():
            if isinstance(value, bool) or not isinstance(value, (int, float)):
                continue
            if isinstance(value, float) and not math.isfinite(value):
                continue
            counts[str(key)] = int(value)
        synced_at = data.get("synced_at")
        version = data.get("version")
        return cls(
            account=_account(data.get("account")),
            games=games,
            favorites=_str_list(data.get("favorites")),
            counts=counts,
            synced_at=synced_at if isinstance(synced_at, str) else "",
            version=version if isinstance(version, int) and not isinstance(version, bool) else 1,
        )


def _as_dict(value) -> dict:
    return value if isinstance(value, dict) else {}


def _as_str(value) -> str:
    return value if isinstance(value, str) else ""


def _as_int(value) -> int | None:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return None
    if isinstance(value, float) and not math.isfinite(value):
        return None
    return int(value)


def _str_list(value) -> list[str]:
    if not isinstance(value, list):
        return []
    return [item for item in value if isinstance(item, str)]


def _account(value) -> Account:
    data = _as_dict(value)
    return Account(
        username=_as_str(data.get("username")),
        display_name=_as_str(data.get("display_name")),
        avatar=_as_str(data.get("avatar")),
    )


def _game(payload) -> Game | None:
    """One game, or ``None`` when its title/id are missing or unusable.

    Optional fields are coerced to their declared types so a hand-edited or
    older cache can never make sorting and filtering raise later.
    """
    data = _as_dict(payload)
    title = data.get("title")
    ident = data.get("id")
    if not isinstance(title, str) or not title:
        return None
    if isinstance(ident, bool) or not isinstance(ident, (str, int, float)):
        return None
    return Game(
        id=str(ident),
        title=title,
        url=_as_str(data.get("url")),
        cover=_as_str(data.get("cover")) or None,
        rating=_as_int(data.get("rating")),
        favorite=data.get("favorite") is True,
        statuses=_str_list(data.get("statuses")),
        lists=_str_list(data.get("lists")),
        played_rank=_as_int(data.get("played_rank")),
        tokens=_str_list(data.get("tokens")),
        franchise=_as_str(data.get("franchise")),
        hay=_as_str(data.get("hay")),
    )
