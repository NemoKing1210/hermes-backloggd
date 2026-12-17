# Scraping Backloggd

The plugin has no API to talk to: Backloggd exposes public profile pages and the plugin reads them.
This document describes what it fetches, how it parses, and how it behaves when the site changes.

## What is fetched

| URL                                            | Purpose                                                                                                    |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `https://backloggd.com/u/<name>/`              | profile: display name, avatar, favorites, privacy signal                                                   |
| `https://backloggd.com/u/<name>/games/<list>/` | a library list, paginated                                                                                  |
| `https://backloggd.com/u/<name>/games/`        | play order, paginated                                                                                      |
| `https://backloggd.com/games/<slug>/`          | game page: metadata, community rating, genres, platforms, developer, release date, screenshots, Metacritic |

Lists read per sync: `played`, `playing`, `backlog`, `wishlist`, plus the status lists `completed`,
`retired`, `shelved`, `abandoned` (all of which live under `games/played` with a status filter on the
page). `maxPages` in settings caps how deep a sync goes.

## The HTTP client

`dashboard/backloggd_games/http.py` is a small `urllib` wrapper:

- a browser-like `User-Agent` and `Accept-Language`; no other headers are spoofed,
- a cookie jar persisted across a sync, because the Anubis challenge leaves an authorisation cookie,
- a separate authenticated client (`AuthManager` in `auth.py`) with its own `auth-cookies.txt` jar,
  so a sync never leaks or drops the account session,
- retries with backoff on `429`, `500`, `502`, `503`, `504`,
- at most three redirects,
- a response-size cap (`response_too_large` above it),
- the configured request delay between pages (`data.requestDelayMs`), so a sync does not hammer the
  site.

Nothing is fetched at import time or when the plugin is enabled. The first request happens at
onboarding or on an explicit sync.

## Anubis proof of work

Backloggd sometimes answers with an [Anubis](https://anubis.techaro.lol/) challenge page instead of
the requested one. `anubis.py` handles it:

1. `parse_challenge(html)` extracts the embedded `anubis_challenge` JSON: a random string, a
   difficulty and an id. Ordinary pages return `None`.
2. The solver searches for the first nonce whose `sha256(random + nonce)` hex digest starts with
   `difficulty` zero nibbles, up to `DEFAULT_MAX_ITERATIONS` (five million).
3. The answer is sent to `/.within.website/x/cmd/anubis/api/pass-challenge` as a **GET** request
   (the endpoint rejects a POST with a 404), which sets a cookie in the shared client.
4. The original URL is retried; if it still fails, the request raises `anubis_failed`.

The important property: a challenge can arrive on **any** request, not only the first, so every fetch
goes through the same wrapper and re-solves when needed. A sync that hits a challenge mid-run
continues where it was.

## Parsing

`scraper.py` uses regular expressions and small typed helpers rather than an HTML parser, because
the runtime is stdlib-only. The rules:

- **Tolerant.** Every field is optional except the slug and the title. A card missing its cover or
  rating is still a card.
- **Typed at the boundary.** `RawCard`, `Profile` and `Library` carry already-normalized values:
  ratings clamped to 1–10, statuses mapped to the known set, strings trimmed and length-capped.
- **Deterministic.** The parser never looks at page layout order beyond the card markup; the sort and
  section order come from the data, not from the DOM position.
- **Private profiles.** `is_private(html)` looks for the site's "private profile" marker; the service
  turns that into `profile_private` instead of an empty library.
- **Pagination.** `has_next_page(html, card_count)` stops when a page has fewer than 40 cards;
  `fetch_list` also stops on an empty page, and `maxPages` is the hard stop.

## What a sync does

1. Fetch the profile, validate that it is public, keep display name and avatar.
2. Fetch each list, page by page, collecting cards.
3. Fetch the play-order page to rank games within "played".
4. Merge everything into a `Library`: one entry per slug, with the list statuses it appears in,
   favorites, rating, playtime and cover.
5. Write the library atomically. On any failure or cancel, the previous library stays untouched.

Enrichment is separate and lazy: `enrich/meta.py` reads the game page, `enrich/steam.py` resolves a
title to a Steam App ID through SteamSpy (or a known App ID) and reads the store page, `enrich/hltb.py`
searches How Long To Beat by title and picks the best match by token overlap. All three keep caches
with timestamps and are refreshed only when stale.

## When Backloggd changes

1. Save the real page as a fixture under `tests/python/fixtures/`.
2. Add a test that parses it through the public function (`parse_cards`, `parse_profile`,
   `parse_meta_page`, …).
3. Fix the parser; keep the tolerant paths for optional fields.
4. Never let a parse failure escape as a raw exception: map it to a structured error and leave the
   previous cache in place.

## Rate limiting and etiquette

- One request at a time, with the configured delay (default 500 ms).
- Retries are bounded; a persistent failure ends the sync with an error the UI can show.
- Public reads identify themselves only by a normal browser user agent and send no credentials.
  Authenticated writes use the user's own Backloggd session only after an explicit connect
  (Hermes internal browser via CDP, or a manually pasted Cookie header): the plugin reads the current
  log from `GET /log/edit/{game_id}`, posts the full Rails log form to
  `/api/user/{user_id}/log/{game_id}` with the CSRF token, and deletes logs with
  `DELETE /playthrough/{playthrough_id}`. A timeout or 5xx after dispatch is read back once instead of
  being retried blindly.
- Please keep the defaults respectful when adding a new fetch path: the site is a community project,
  and a sync or write is not worth a ban.
