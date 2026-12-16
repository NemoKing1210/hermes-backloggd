"""Portable iCalendar (.ics) export for wishlist release dates."""

from __future__ import annotations

from datetime import UTC, date, datetime, timedelta

_DATE_FORMATS = (
    "%d %b, %Y",
    "%d %b %Y",
    "%d %B, %Y",
    "%d %B %Y",
    "%b %d, %Y",
    "%B %d, %Y",
    "%Y-%m-%d",
)


def parse_release_date(value) -> date | None:
    if not isinstance(value, str) or not value.strip():
        return None
    cleaned = " ".join(value.strip().split())
    for fmt in _DATE_FORMATS:
        try:
            return datetime.strptime(cleaned, fmt).date()
        except ValueError:
            continue
    return None


def _escape(text) -> str:
    value = str(text or "")
    value = value.replace("\r\n", "\n").replace("\r", "\n")
    value = value.replace("\\", "\\\\").replace(";", "\\;").replace(",", "\\,")
    return value.replace("\n", "\\n")


def _fold(line: str) -> list[str]:
    if len(line.encode("utf-8")) <= 75:
        return [line]
    chunks: list[str] = []
    current = ""
    size = 0
    for char in line:
        char_size = len(char.encode("utf-8"))
        if size + char_size > 75:
            chunks.append(current)
            current = " " + char
            size = 1 + char_size
        else:
            current += char
            size += char_size
    if current:
        chunks.append(current)
    return chunks


def generate_ics(
    events: list[dict],
    *,
    now: datetime | None = None,
    calendar_name: str = "Backloggd wishlist",
) -> str:
    moment = now or datetime.now(UTC)
    if moment.tzinfo is None:
        moment = moment.replace(tzinfo=UTC)
    dtstamp = moment.astimezone(UTC).strftime("%Y%m%dT%H%M%SZ")
    lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//hermes-backloggd//EN",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        f"X-WR-CALNAME:{_escape(calendar_name)}",
    ]
    for event in events or []:
        if not isinstance(event, dict):
            continue
        day = event.get("date")
        if not isinstance(day, date):
            continue
        slug = str(event.get("slug") or "")
        title = str(event.get("title") or slug)
        if not title:
            continue
        url = str(event.get("url") or "")
        lines.extend(
            [
                "BEGIN:VEVENT",
                f"UID:{_escape(slug)}@hermes-backloggd",
                f"DTSTAMP:{dtstamp}",
                f"DTSTART;VALUE=DATE:{day.strftime('%Y%m%d')}",
                f"DTEND;VALUE=DATE:{(day + timedelta(days=1)).strftime('%Y%m%d')}",
                f"SUMMARY:{_escape(title)}",
                f"DESCRIPTION:{_escape(url or title)}",
                "BEGIN:VALARM",
                "ACTION:DISPLAY",
                f"DESCRIPTION:{_escape(title)}",
                "TRIGGER:-P1D",
                "END:VALARM",
                "END:VEVENT",
            ]
        )
    lines.append("END:VCALENDAR")
    folded: list[str] = []
    for line in lines:
        folded.extend(_fold(line))
    return "\r\n".join(folded) + "\r\n"


__all__ = ["generate_ics", "parse_release_date"]
