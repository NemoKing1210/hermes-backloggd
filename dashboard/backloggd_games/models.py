"""Serializable domain models shared by the sync engine, API and tests."""

from __future__ import annotations

from dataclasses import asdict, dataclass, field, fields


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
        for slug, payload in (data.get("games") or {}).items():
            if isinstance(payload, dict):
                games[str(slug)] = _build(Game, payload)
        counts = {
            str(key): int(value)
            for key, value in (data.get("counts") or {}).items()
            if isinstance(value, (int, float))
        }
        synced_at = data.get("synced_at")
        version = data.get("version")
        return cls(
            account=_build(Account, data.get("account") or {}),
            games=games,
            favorites=[
                str(item) for item in data.get("favorites") or [] if isinstance(item, str)
            ],
            counts=counts,
            synced_at=synced_at if isinstance(synced_at, str) else "",
            version=version if isinstance(version, int) else 1,
        )


def _build(kind, payload: dict):
    """Construct ``kind`` from a dict, ignoring fields it does not know."""
    known = {item.name for item in fields(kind)}
    return kind(**{key: value for key, value in payload.items() if key in known})
