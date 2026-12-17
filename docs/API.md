# HTTP API

The plugin mounts a FastAPI router at **`/api/plugins/hermes-backloggd/`**. The desktop bundle calls
these routes through `ctx.rest` using plugin-relative paths (`/games`, not the full URL). Nothing here
is a public API — it is the seam between the two halves of the plugin and may change between minor
versions.

Most routes read cached state and take no authentication (the host has already authenticated the
session). The `/auth*`, `/writes`, `/pending*` and `/games/{id}/log` routes manage an authenticated
Backloggd session and real writes; the session cookies live in `auth-cookies.txt` and are never
returned by any route. Blocking work runs in a thread, so a slow scrape never stalls the host event
loop.

## Errors

A failure returns an HTTP status and a structured body:

```json
{ "code": "profile_private", "params": { "username": "someone" }, "detail": "optional debug text" }
```

The UI renders `errors.<code>` from the active locale catalog and interpolates `params`. Codes in use
include `bad_request`, `invalid_username`, `not_configured`, `cache_missing`, `game_not_found`,
`game_ambiguous`, `validation_error`, `storage_error`, `import_invalid`, `import_too_large`,
`import_too_many`, `backup_not_found`, `trash_not_found`, `notifications_unavailable`,
`notifications_failed`, `profiles_unavailable`, `hermes_profile_not_found`, `hermes_profile_exists`,
`profile_create_failed`, `profile_not_found`, `profile_private`, `network_error`,
`response_too_large`, `anubis_failed`, `sync_in_progress`, `sync_cancelled`, `auth_required`,
`auth_expired`, `auth_invalid`, `auth_mismatch`, `browser_unavailable`, `browser_no_session`,
`log_missing`, `write_failed`, `write_unconfirmed`, `write_unsupported`, `pending_not_found`,
`pending_conflict` and `pending_expired`.
Unexpected exceptions are logged with tracebacks; `OSError` returns `storage_error` with a bounded
`reason` param.

## Status and configuration

| Method | Path             | Body / query           | Returns                                                            |
| ------ | ---------------- | ---------------------- | ------------------------------------------------------------------ |
| `GET`  | `/health`        | —                      | `{ version, configured, has_library, synced_at, games, username }` |
| `GET`  | `/config`        | —                      | the full normalized configuration                                  |
| `PUT`  | `/config`        | `{ "patch": { ... } }` | the configuration after the merge                                  |
| `POST` | `/client-locale` | `{ "locale": "ru" }`   | `{ locale }` — remembered for chat replies                         |

`GET /config` returns the normalized groups `account`, `appearance`, `cards`, `blocks`, `series`,
`similar`, `suggest`, `stats`, `prices`, `data`, `notifications`, `librarian` and `writes`
(`writes.confirmBots` defaults to `false`).

`PUT /config` deep-merges a patch, then normalizes every field (enums clamped to known values,
numbers range-checked, unknown keys dropped). A malformed patch is a `400 bad_request`.

## Account

| Method | Path               | Body                             | Returns                                                 |
| ------ | ------------------ | -------------------------------- | ------------------------------------------------------- |
| `POST` | `/account/preview` | `{ "value": "nickname or URL" }` | `{ username, display_name, avatar, profile_url }`       |
| `POST` | `/account`         | `{ "value": "..." }`             | the saved account; imports a matching legacy cache once |

`value` accepts a bare nickname, `@nickname`, or a `backloggd.com/u/<name>` URL. A private or missing
profile is reported as `profile_private` / `profile_not_found`.

## Session and writes

The plugin can connect an authenticated Backloggd session and write real logs. Session secrets live
only in `session.json` (metadata + CSRF token, mode `0600`) and `auth-cookies.txt`; neither is ever
included in exports, backups, diagnostics, logs or responses. Bots call writes through the
`backloggd_log` / `backloggd_pending` tools; when `writes.confirmBots` is `true`, a bot write becomes a
pending operation approved from the plugin UI or by the bot after the user says yes.

| Method   | Path                    | Body                                                                                                        | Returns                                                                                                    |
| -------- | ----------------------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `GET`    | `/auth`                 | —                                                                                                           | `{ connected, source, username, user_id, connected_at, last_validated_at, browserAvailable }`              |
| `POST`   | `/auth/manual`          | `{ "cookie": "_backloggd_session=..." }`                                                                    | auth status; invalid sessions return `auth_invalid`                                                        |
| `POST`   | `/auth/browser`         | `{}`                                                                                                        | auth status read from the Hermes browser via CDP (`browser_unavailable` / `browser_no_session` on failure) |
| `DELETE` | `/auth`                 | —                                                                                                           | disconnected auth status (deletes both secret files)                                                       |
| `GET`    | `/games/{game_id}/log`  | —                                                                                                           | `{ game, log }` current remote log fields (requires session; `auth_required` / `auth_expired`)             |
| `POST`   | `/writes`               | `{ "operation": "add\|status\|rate\|favorite\|fields\|remove", "game"\|"slug"\|"gameId", "fields": {...} }` | `{ ok, game, log? }`; `remove` returns `{ ok, game, removed: true }`                                       |
| `GET`    | `/pending`              | —                                                                                                           | `{ items: [...] }` newest first                                                                            |
| `POST`   | `/pending/{id}/approve` | `{}`                                                                                                        | updated pending item (`status: done\|failed`); auth errors leave it pending                                |
| `POST`   | `/pending/{id}/reject`  | `{}`                                                                                                        | updated pending item (`status: rejected`)                                                                  |

`operation` fields: `add`/`status` take `{status}` (one of `playing, completed, backlog, wishlist,
shelved, abandoned, retired, played` and replace the shelf flags), `rate` takes `{rating: 1-10|null}`,
`favorite` takes `{favorite: bool}`, `fields` takes any of `review, reviewSpoilers, startDate,
finishDate, platform, hours, minutes`, and `remove` takes `{}`. Writes are serialized; a sync that
overlaps a write discards its stale snapshot and restarts. An ambiguous timeout/5xx is read back once
and may return `write_unconfirmed` without blind retries.

## Library

| Method | Path                 | Query                                                      | Returns                                                                |
| ------ | -------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------- |
| `GET`  | `/overview`          | —                                                          | profile, counts per section, staleness, last sync, suggestions preview |
| `GET`  | `/games`             | `section, rating, favorites, q, sort, offset, limit, seed` | `{ items, total, offset, limit }`                                      |
| `GET`  | `/games/{game_id}`   | —                                                          | the full game record with resolved metadata                            |
| `GET`  | `/similar/{game_id}` | `limit, min_score`                                         | scored similar games                                                   |
| `GET`  | `/stats`             | —                                                          | every aggregate the statistics page renders                            |
| `GET`  | `/suggest`           | `source (backlog\|wishlist\|both), limit`                  | picks with a reason code                                               |

`section` is one of `all, playing, completed, backlog, wishlist, retired, shelved, abandoned,
played_only, favorites`. `sort` is one of `played, played_asc, rating, rating_asc, unrated, title,
title_desc, status, favorites, series, shuffle`. `seed` makes `shuffle` stable across pages.

## Enrichment

| Method | Path              | Query                              | Returns                              |
| ------ | ----------------- | ---------------------------------- | ------------------------------------ |
| `GET`  | `/meta`           | `slugs` (comma-separated)          | cached Backloggd/Metacritic metadata |
| `GET`  | `/steam/status`   | —                                  | `{ available, region, currency }`    |
| `GET`  | `/steam/game`     | `title, appid, region`             | price, reviews, screenshots, App ID  |
| `GET`  | `/steam/prefetch` | `titles` (pipe-separated), `limit` | prefetch progress                    |
| `GET`  | `/hltb`           | `titles` (pipe-separated)          | completion-time estimates            |

Enrichment is cached and lazy. A title that matches nothing returns an empty result with
`found: false`; it never returns another game's data.

## Sync

| Method | Path           | Returns                                                                                                                              |
| ------ | -------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `POST` | `/sync`        | `{ running, phase, list, page, games, started_at, finished_at, error, cancel_requested }`; `409 sync_in_progress` if a run is active |
| `GET`  | `/sync/status` | the same status object (`phase` is `idle`, `profile`, `list`, `enrich` or `done`)                                                    |
| `POST` | `/sync/cancel` | the status object with `cancel_requested: true`                                                                                      |

Progress is polled; there is no streaming endpoint. A failed or cancelled run leaves the previous
library in place.

## Maintenance

| Method   | Path                    | Body / query                                            | Returns                                                                                                   |
| -------- | ----------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `POST`   | `/cache/clear`          | `{ "kind": "library"\|"meta"\|"steam"\|"hltb"\|"all" }` | `{ cleared: [...] }`                                                                                      |
| `GET`    | `/export`               | `format=json\|csv`                                      | a file download with `Content-Disposition`                                                                |
| `GET`    | `/diagnostics`          | —                                                       | versions, paths, cache presence flags, legacy-plugin presence, last errors, quarantined files and backups |
| `GET`    | `/history`              | —                                                       | snapshots, latest diff and insights                                                                       |
| `GET`    | `/trash`                | —                                                       | deleted personal overlay entries                                                                          |
| `POST`   | `/trash/restore`        | `{ "id": "..." }`                                       | restored entry                                                                                            |
| `POST`   | `/trash/delete`         | `{ "id": "..." }`                                       | `{ "deleted": id }`                                                                                       |
| `PUT`    | `/overlay/{slug}`       | personal fields                                         | `{ "personal": ... }`                                                                                     |
| `DELETE` | `/overlay/{slug}`       | —                                                       | moves personal data to trash                                                                              |
| `POST`   | `/import`               | `{ "data", "format", "mode", "preview" }`               | plan counts/changes/errors and whether applied                                                            |
| `GET`    | `/backups`              | —                                                       | library backup list                                                                                       |
| `POST`   | `/backups/restore`      | `{ "name": "..." }`                                     | restored backup name                                                                                      |
| `POST`   | `/backups/delete`       | `{ "name": "..." }`                                     | deleted backup name                                                                                       |
| `GET`    | `/notifications/status` | —                                                       | gateway status, job, targets, current settings and digest preview                                         |
| `PUT`    | `/notifications`        | settings fields                                         | updated notification settings and status                                                                  |
| `POST`   | `/notifications/test`   | `{ "target": "..." }` (optional)                        | `{ "ok": true }`                                                                                          |
| `GET`    | `/wishlist.ics`         | —                                                       | a `text/calendar` download of wishlist release dates                                                      |

## Librarian profile

| Method   | Path               | Body                                | Returns                                                                                                                                                                                |
| -------- | ------------------ | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET`    | `/profiles`        | —                                   | `{ available, error, current, target: "backloggd", linked, profiles: [{ id, name, title, description, isDefault, isCurrent, isLinked, hasAvatar, personaApplied, pluginInstalled }] }` |
| `POST`   | `/profiles/create` | `{}`                                | status + `result: { created: "backloggd", applied: { profile, files, warnings } }`                                                                                                     |
| `PUT`    | `/profiles/link`   | `{ "name": "...", "apply": false }` | status + `result: { linked, applied }` (`applied` is `null` unless `apply` is true)                                                                                                    |
| `POST`   | `/profiles/apply`  | `{ "name": "..." }`                 | `{ result: { profile, files, warnings } }`                                                                                                                                             |
| `DELETE` | `/profiles/link`   | —                                   | status after clearing the binding                                                                                                                                                      |

`config.librarian.profile` stores the bound profile id (empty when unlinked). Creating the librarian
runs `hermes profile create backloggd --clone-from <current>`, applies the Backloggd `SOUL.md`,
memory entries, `profile.yaml` title/description and `assets/avatar.png`, and copies the library data
files (`config.json`, `library.json`, `overlay.json`, `history.json`). Linking an existing profile
only stores the binding; `apply` (or `POST /profiles/apply`) explicitly replaces `SOUL.md`, merges
memory entries idempotently within the memory limit, updates metadata/avatar and backs up existing
files under `plugin-data/hermes-backloggd/profile-backups/<profile>/` (three kept). `DELETE /profiles/link`
never touches profile files. Errors: invalid names are `validation_error` with `field=profile`, a
non-boolean `apply` is `bad_request`, missing targets are `hermes_profile_not_found` (404), existing
creations `hermes_profile_exists` (409), a missing Hermes CLI `profiles_unavailable` (503) and a
failed CLI run `profile_create_failed` (502).

Diagnostics contains no secrets: the paths are the user's own local paths, returned so that a bug
report can be filled in without guessing.
