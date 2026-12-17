# Architecture

`hermes-backloggd` is one Hermes plugin folder with two halves that never share memory, only HTTP.

```
Hermes process
├── Python half
│   ├── __init__.py            → /games chat command
│   └── dashboard/
│       ├── plugin_api.py      → FastAPI router at /api/plugins/hermes-backloggd/
│       └── backloggd_games/   → stdlib-only domain package
│           ├── config.py      versioned settings, normalization
│           ├── storage.py     atomic JSON stores
│           ├── paths.py       data locations
│           ├── scraper.py     Backloggd pages → typed records
│           ├── anubis.py      proof-of-work challenge solver
│           ├── library.py     records → library model
│           ├── sync.py        background sync worker
│           ├── stats.py       aggregates for the statistics page
│           ├── similar.py     similarity scoring
│           ├── suggest.py     what-to-play picks
│           ├── actions.py     shared chat/agent-tool operations
│           ├── agent_tools.py Hermes agent tools, schemas and handlers
│           ├── auto_sync.py   background sync cadence
│           ├── history.py     snapshots, diffs and insights
│           ├── budget.py      HLTB time budget
│           ├── overlay.py     local personal data validation
│           ├── importer.py    JSON/CSV import planning
│           ├── ical.py        wishlist release .ics
│           ├── notifications.py / notifications_cli.py / gateway.py
│           ├── librarian.py   Backloggd persona constants and memory entries
│           ├── profiles.py    Hermes profile bridge, backups and avatar/data copy
│           ├── auth.py        Backloggd session metadata, cookie jar and CSRF refresh
│           ├── writes.py      log form parsing, validation, remote writer, local patch
│           ├── pending.py     pending bot write operations and expiry
│           ├── migrate.py     one-shot import of the old cache
│           └── enrich/        steam.py, hltb.py, meta.py
├── dashboard/host_browser.py  lazy CDP adapter to Hermes' internal browser cookies
└── Desktop renderer
    └── desktop/plugin.js      committed bundle of desktop/src/
        ├── index.js           contributions + settings page
        ├── api.js             thin client over ctx.rest
        ├── state.js           atoms
        ├── i18n.js            locale bundles, plurals, formatting
        ├── pages/             App, Onboarding, Library, Game, Stats, Settings
        ├── components/        cards, filters, viewer, banner, empty/error states
        ├── blocks/            Meta, Hltb, Steam, Similar, Series
        ├── charts/            Donut, BarChart, Histogram, StatTile
        └── lib/               pure helpers, English fallback strings
```

## Why two halves

Hermes plugins have an agent half (Python, can run commands and tools) and an optional desktop half
(a single ESM bundle rendered in the app). Scraping, caching and heavy computation belong in Python:
it has the standard library, it survives the page being closed, and it can run a worker thread. The
desktop half stays a thin view — every remote read and write goes through `ctx.rest`, which the host
routes to the Python API. That keeps the bundle small and puts one testable seam between UI and
network.

## Request flow

1. The page calls `getApi().games({...})` from `desktop/src/api.js`.
2. `ctx.rest('/games?...')` reaches the host, which forwards to the plugin router.
3. `plugin_api.py` runs the service method in a thread (`asyncio.to_thread`) so the event loop is
   never blocked by a scrape.
4. The service reads from the on-disk library and caches. It never scrapes on a page read; scraping
   happens only during sync or an explicit enrichment request.
5. Errors come back as `{"code", "params", "detail"}` with a matching HTTP status; the UI maps the
   code to `errors.<code>` in the active catalog. Unexpected exceptions are logged with tracebacks;
   `OSError` becomes `storage_error` with a bounded reason.
6. `plugin_api.py` hashes the `backloggd_games` sources at import and drops stale modules when
   Hermes remounts the plugin after an update, so new routes never call the previous release's
   classes until a restart.

## Sync

`sync.py` owns a single worker thread, guarded by a lock and a generation counter:

1. `POST /sync` starts a run unless one is active.
2. The worker fetches the profile, then each list page through `scraper.py`, solving Anubis
   challenges in `anubis.py` when the site answers with one.
3. Records are merged into a library object. Nothing replaces the stored library until the run
   completes; a failure or a cancel leaves the previous library intact.
4. Progress and status live in `state.json` and are polled through `GET /sync/status`.
5. On success the new library is written atomically and a fresh timestamp recorded.
6. Writes bump a persisted `write_seq` under the shared mutation lock; a sync that started before the
   write discards its stale snapshot (emitting `sync.stale`) and restarts instead of overwriting the
   patched library.

Enrichment (Steam, HLTB, Metacritic) is lazy: a game page asks for its own block, with small caches
keyed by title or slug. Batch prefetch runs at low priority with the configured delay.

## State on disk

Everything lives in `plugin_data_dir("hermes-backloggd")`:

| File                                                     | Contents                                                                                                                                                                               |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `config.json`                                            | versioned settings, normalized on read (`account`, `appearance`, `cards`, `blocks`, `series`, `similar`, `suggest`, `stats`, `prices`, `data`, `notifications`, `librarian`, `writes`) |
| `library.json`                                           | the synced library (profile, lists, order, favorites, timestamp)                                                                                                                       |
| `state.json`                                             | sync status, chat locale, migration flags, `write_seq`                                                                                                                                 |
| `session.json`                                           | authenticated Backloggd session metadata, CSRF token, user id (mode `0600`, never exported)                                                                                            |
| `auth-cookies.txt`                                       | authenticated Backloggd cookie jar (never exported/backed up)                                                                                                                          |
| `pending.json`                                           | pending bot write operations awaiting approval (24h expiry)                                                                                                                            |
| `meta_cache.json`, `hltb_cache.json`, `steam_cache.json` | enrichment caches with timestamps                                                                                                                                                      |
| `overlay.json`, `trash.json`                             | local personal notes/tags/queue/dates and deleted entries                                                                                                                              |
| `history.json`                                           | compact library snapshots for diffs and insights                                                                                                                                       |
| `library.backup-*.json`                                  | rotating pre-sync/pre-import backups (five kept)                                                                                                                                       |
| `*.corrupt*`                                             | quarantined unreadable documents (three rotating copies)                                                                                                                               |

Writes go through `write_json_atomic` (temporary file + `os.replace`). Reads tolerate missing,
truncated or older-schema files by returning an empty store and recording a diagnostic. A corrupt
document is quarantined as `*.corrupt`; older copies rotate through `*.corrupt.1` and
`*.corrupt.2`, so repeated failures never overwrite the first piece of evidence.

## Auto-sync, history, overlay and import

`Service` owns a daemon worker that ticks `maybe_run_scheduled_sync()` and starts a sync when
`data.autoSync` says the last library timestamp is due; `get_service()` stops the previous worker
before creating one for another data directory. Each successful sync calls `record_snapshot()`,
which stores a compact per-game snapshot in `history.json` (24 kept) and powers diffs, insights and
the statistics history card. `budget.py` aggregates cached HLTB main-story hours by status bucket.

Personal data lives in `overlay.json`, keyed by game slug, with notes, tags, a queue flag and a
completion date. Deleting overlay data moves it to `trash.json` (50 kept) for restore or permanent
delete. `importer.py` parses library JSON/CSV exports and plans merge/replace imports with
per-entry validation errors; `Service.import_library()` creates a backup first, writes atomically
and records a snapshot. `ical.py` turns cached Steam release dates for wishlist games into an `.ics`
calendar. `notifications.py` builds a localized digest from suggestions and staleness;
`gateway.py` adapts Hermes cron/gateway without storing bot tokens.

## Chat and agent tools

`service.chat_reply` renders the localized `/games` command: summary, `help`, `status`, `setup`,
`sync`, `lang`, `top`, `suggest`, section lists (including `dropped`) and search, with Russian
aliases for common subcommands. `agent_tools.py` registers eleven tools in the `backloggd`
toolset through `ctx.register_tool()` (declared in `plugin.yaml` as `provides_tools`): status,
list, game, stats, suggest, top, sync, setup, lang, log and pending. Handlers return JSON strings, never raise, and carry a
structured `code`, `params` and localized `message` on failure. Both surfaces call `actions.py` for
locale resolution, filter validation, game resolution (slug/id/exact title/unique substring),
suggestions, language switching and sync start.

## Librarian profile

Settings → Profile can create or link a Hermes Bot Mode profile named **Backloggd**. `librarian.py`
holds the fixed persona text, role marker, memory entries, data allow-list and validation rules;
`profiles.py` (`HermesProfilesBridge`) lists profiles under the Hermes root, runs the local
`hermes profile create backloggd --clone-from <current>` CLI and writes profile files atomically:
`SOUL.md`, `memories/MEMORY.md` (`§`-delimited entries merged within the memory limit),
`profile.yaml` (`description` and `ui_meta['hermes-bots'].title`) and `assets/avatar.png` from the
plugin icon. New profiles also receive the `config.json`, `library.json`, `overlay.json` and
`history.json` data files; existing profiles are modified only by an explicit apply, which backs up
the replaced files under `<plugin data>/profile-backups/<profile>/` (three kept). The desktop
Profile section drives the five `/profiles*` routes; preview backends provide in-memory bridges.

## Desktop registration

`desktop/src/index.js` registers, on enable:

- a route at `/backloggd` and a sidebar entry (order 61, `game` codicon),
- four command-palette entries (open library, what to play, sync now, settings),
- a composer button (skippable via `blocks.chatButton`),
- one settings page with nine child sections.

Locale changes re-register the contributions so labels follow the app language. Every registration
returns a disposer, and the plugin disposes them all on unload.

## Desktop styling

The desktop half is styled by `desktop/src/styles.css`, imported as text and injected once at
register time (`lib/styles.js`). Disk plugins are **not** scanned by the app's Tailwind build, so
utility classes are not a safe surface; the reliable one is the app's CSS variables.

- **Namespace.** Every class starts with `hg-`. Layout responds to the pane, not the window:
  `.hg-page` is an inline-size container and `720px`/`900px` container queries collapse the rail
  and the game split.
- **Tokens only.** Colours, strokes, surfaces, radii, shadows and fonts come from `--ui-*`,
  `--dt-*`, `--radius-*`, `--shadow-*`, `--font-*` (plus plugin-owned `--hg-*`). Never write a hex,
  `rgb()` or `hsl()` literal. `tests/js/tokens.test.js` fails on a variable the app has removed;
  `tests/js/theme.test.js` fails on a colour literal.
- **Page header.** `components/PageHeader.js` projects its children into
  `workspace.pageHeader` through `WorkspacePageHeaderControl`, and renders an inline bar when the
  host does not provide that control (older Hermes, route tiles). The host paints page controls
  inside a tab slot capped at `12rem`; `styles.css` lifts that cap for
  `[data-panel-page-header] > [data-slot='pane-tab']`. The `.hg-page-header` wrapper is itself an
  inline-size container, which is what makes the account badge collapse by pane width.
- **Errors.** `components/ErrorBoundary.js` wraps the page body (keyed by route, so navigation
  clears an error) and every game-page section. A failing block leaves the rest of the page
  usable; Retry resets the boundary, and the page boundary offers Back out of an open game.
- **Covers.** Posters go through `components/Cover.js`: fade-in on decode, same-sized fallback for
  dead URLs, `priority` for the first grid row.
- **Continuity.** Filters, view and sort persist through `lib/prefs.js`; so does the active tab.
  The library restores its scroll position, focus returns to the card that opened a game
  (`lib/focus.js`), and `/` focuses search (`lib/keys.js`).
- **Direction.** Arabic switches the page, onboarding and settings roots to `dir="rtl"`
  (`isRtlLocale` in `i18n.js`); stylesheet offsets use logical properties (`inset-inline-*`,
  `margin-inline-*`, `text-align: start`).
- **Tests.** `react` and `react-dom` are devDependencies only for `react-dom/server` renders of
  SDK-free components (`tests/js/cover.test.js`). A handful of targeted source scans in
  `tests/js/structure.test.js`, `tests/js/a11y.test.js` and `tests/js/rtl.test.js` guard
  SDK-coupled components and the stylesheet rules that cannot be rendered; the bundle still treats
  React as external.
- **Preview.** `preview/` runs on the shared
  [`@nemoking/hermes-plugin-preview`](https://github.com/NemoKing1210/hermes-plugin-preview)
  framework: `preview/preview.js` wires the real `desktop/src/` into the framework shell and mock
  SDK, `preview/backend.py` serves the plugin routes over a stdlib HTTP API backed by the real
  `backloggd_games` service with seeded data from `preview/scenarios.json`, and
  `preview/static-backend.js` mirrors the same routes in the browser for the GitHub Pages build.

## Deliberate constraints

- **Stdlib-only Python.** No dependencies to audit, bundle or pin for the runtime.
- **Committed bundle.** Users install by cloning; there is no build step on their machine. CI
  prevents drift.
- **No network at import.** Enabling the plugin performs no request until the user acts.
- **Structured errors.** Translation happens only in the UI, where the locale lives.
