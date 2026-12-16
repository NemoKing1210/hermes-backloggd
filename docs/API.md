# HTTP API

The plugin mounts a FastAPI router at **`/api/plugins/hermes-backloggd/`**. The desktop bundle calls
these routes through `ctx.rest` using plugin-relative paths (`/games`, not the full URL). Nothing here
is a public API — it is the seam between the two halves of the plugin and may change between minor
versions.

All routes are read-mostly, take no authentication (the host has already authenticated the session),
and return JSON unless noted. Blocking work runs in a thread, so a slow scrape never stalls the host
event loop.

## Errors

A failure returns an HTTP status and a structured body:

```json
{ "code": "profile_private", "params": { "username": "someone" }, "detail": "optional debug text" }
```

The UI renders `errors.<code>` from the active locale catalog and interpolates `params`. Codes in use
include `bad_request`, `invalid_username`, `not_configured`, `cache_missing`, `game_not_found`,
`game_ambiguous`, `validation_error`, `storage_error`, `profile_not_found`, `profile_private`,
`network_error`, `response_too_large`, `anubis_failed`, `sync_in_progress` and `sync_cancelled`.
Unexpected exceptions are logged with tracebacks; `OSError` returns `storage_error` with a bounded
`reason` param.

## Status and configuration

| Method | Path | Body / query | Returns |
| --- | --- | --- | --- |
| `GET` | `/health` | — | `{ version, configured, has_library, synced_at, games, username }` |
| `GET` | `/config` | — | the full normalized configuration |
| `PUT` | `/config` | `{ "patch": { ... } }` | the configuration after the merge |
| `POST` | `/client-locale` | `{ "locale": "ru" }` | `{ locale }` — remembered for chat replies |

`GET /config` returns the normalized groups `account`, `appearance`, `cards`, `blocks`, `series`,
`similar`, `suggest`, `stats`, `prices` and `data`.

`PUT /config` deep-merges a patch, then normalizes every field (enums clamped to known values,
numbers range-checked, unknown keys dropped). A malformed patch is a `400 bad_request`.

## Account

| Method | Path | Body | Returns |
| --- | --- | --- | --- |
| `POST` | `/account/preview` | `{ "value": "nickname or URL" }` | `{ username, display_name, avatar, profile_url }` |
| `POST` | `/account` | `{ "value": "..." }` | the saved account; imports a matching legacy cache once |

`value` accepts a bare nickname, `@nickname`, or a `backloggd.com/u/<name>` URL. A private or missing
profile is reported as `profile_private` / `profile_not_found`.

## Library

| Method | Path | Query | Returns |
| --- | --- | --- | --- |
| `GET` | `/overview` | — | profile, counts per section, staleness, last sync, suggestions preview |
| `GET` | `/games` | `section, rating, favorites, q, sort, offset, limit, seed` | `{ items, total, offset, limit }` |
| `GET` | `/games/{game_id}` | — | the full game record with resolved metadata |
| `GET` | `/similar/{game_id}` | `limit, min_score` | scored similar games |
| `GET` | `/stats` | — | every aggregate the statistics page renders |
| `GET` | `/suggest` | `source (backlog\|wishlist\|both), limit` | picks with a reason code |

`section` is one of `all, playing, completed, backlog, wishlist, retired, shelved, abandoned,
played_only, favorites`. `sort` is one of `played, played_asc, rating, rating_asc, unrated, title,
title_desc, status, favorites, series, shuffle`. `seed` makes `shuffle` stable across pages.

## Enrichment

| Method | Path | Query | Returns |
| --- | --- | --- | --- |
| `GET` | `/meta` | `slugs` (comma-separated) | cached Backloggd/Metacritic metadata |
| `GET` | `/steam/status` | — | `{ available, region, currency }` |
| `GET` | `/steam/game` | `title, appid, region` | price, reviews, screenshots, App ID |
| `GET` | `/steam/prefetch` | `titles` (pipe-separated), `limit` | prefetch progress |
| `GET` | `/hltb` | `titles` (pipe-separated) | completion-time estimates |

Enrichment is cached and lazy. A title that matches nothing returns an empty result with
`found: false`; it never returns another game's data.

## Sync

| Method | Path | Returns |
| --- | --- | --- |
| `POST` | `/sync` | `{ running, phase, list, page, games, started_at, finished_at, error, cancel_requested }`; `409 sync_in_progress` if a run is active |
| `GET` | `/sync/status` | the same status object (`phase` is `idle`, `profile`, `list`, `enrich` or `done`) |
| `POST` | `/sync/cancel` | the status object with `cancel_requested: true` |

Progress is polled; there is no streaming endpoint. A failed or cancelled run leaves the previous
library in place.

## Maintenance

| Method | Path | Body / query | Returns |
| --- | --- | --- | --- |
| `POST` | `/cache/clear` | `{ "kind": "library"\|"meta"\|"steam"\|"hltb"\|"all" }` | `{ cleared: [...] }` |
| `GET` | `/export` | `format=json\|csv` | a file download with `Content-Disposition` |
| `GET` | `/diagnostics` | — | versions, paths, cache sizes, legacy-plugin presence, last errors |

Diagnostics contains no secrets: the paths are the user's own local paths, returned so that a bug
report can be filled in without guessing.
