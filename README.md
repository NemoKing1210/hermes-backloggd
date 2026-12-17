# hermes-backloggd

<p align="center">
  <img src="docs/assets/plugin-icon.png" alt="Hermes Backloggd icon" width="96">
</p>

**English** · [Русский](README.ru.md)

[![CI](https://github.com/NemoKing1210/hermes-backloggd/actions/workflows/ci.yml/badge.svg)](https://github.com/NemoKing1210/hermes-backloggd/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Python 3.11+](https://img.shields.io/badge/python-3.11%2B-blue.svg)](pyproject.toml)
[![Hermes plugin](https://img.shields.io/badge/Hermes-plugin-7c5cff.svg)](https://github.com/NemoKing1210/hermes-backloggd)
[![Languages](https://img.shields.io/badge/i18n-14%20languages-success.svg)](docs/I18N.md)

Your [Backloggd](https://backloggd.com) shelf, inside [Hermes Agent](https://github.com/NemoKing1210/hermes-backloggd).
The plugin reads any **public** Backloggd profile, keeps a local library in sync, and turns it into a
browsable desktop page, a statistics dashboard, a game detail view enriched with Steam, How Long To
Beat and Metacritic data, and a `/games` chat command.

It is self-contained: no account linking, no API keys, no companion service. Everything talks to
Backloggd directly, and all state lives on your machine.

## Features

- **Onboarding first.** On the first launch the plugin asks for your Backloggd nickname or profile
  link — nothing is hardcoded, and any public profile works.
- **Library with sections.** All games, playing, completed, backlog, wishlist, retired, shelved,
  abandoned, played-only and favorites, filtered by rating, searchable, sortable, in a grid or a
  list, with pagination.
- **Game pages.** Cover, rating, status, playtime, genres, platforms, developer, release date,
  community rating and rating distribution, screenshots with a keyboard-driven viewer, How Long To
  Beat estimates, Steam price and review data, Metacritic score, similar games and series order.
- **Statistics.** Totals, rated/unrated split, averages, favorites, status mix, rating bands,
  rating histogram, top genres, series completion and top-rated/recent lists.
- **What to play.** Suggestions drawn from your backlog, wishlist or both, with a reason for each
  pick.
- **History and time budget.** Every sync records a compact snapshot; the statistics page shows the
  latest changes (added, completed, dropped, rating changes), insights and a How Long To Beat time
  budget for backlog, wishlist and completed games.
- **Personal overlay.** Private notes, tags, a play-queue flag and a completion date live in their
  own store, survive syncs, export with the library and support a restoreable trash.
- **Backups and import.** JSON/CSV import with preview and merge/replace modes, automatic library
  backups before syncs and imports, backup restore/delete, and a wishlist release `.ics`.
- **Notifications.** Optional daily or weekly digest delivered through the Hermes gateway cron
  (what-to-play picks and stale-library warnings), with a live preview and test message.
- **Sync you control.** Manual sync, optional auto-sync every 6 hours, daily or weekly, progress
  reporting, cancel, and a cache that survives a failed or cancelled run.
- **Chat and agent tools.** `/games` (plus `help`, `status`, `setup <user>`, `sync`, `lang <code>`,
  `top [N]`, `suggest [N]`, sections, search, and Russian aliases) works in the Hermes chat without
  opening the page. Eleven Hermes agent tools (`backloggd_status`, `backloggd_list`,
  `backloggd_game`, `backloggd_stats`, `backloggd_suggest`, `backloggd_top`, `backloggd_sync`,
  `backloggd_setup`, `backloggd_lang`, `backloggd_log`, `backloggd_pending`) let natural-language
  requests work in any Hermes chat, including the Telegram gateway bot, and optionally change the
  real Backloggd library with confirmation gating.
- **Librarian profile.** **Settings → Backloggd → Profile** can create the Bot Mode profile
  **Backloggd** (id `backloggd`) or link an existing Hermes profile. Creating it clones your current
  profile, applies the Backloggd gamer-librarian `SOUL.md`, seeded memory, title and plugin icon,
  and copies the current library data so the bot can chat about games and look up what you played,
  are playing or plan to play. Applying the persona to an existing profile is explicit and backs up
  the replaced files first.
- **14 languages.** English, Russian, Ukrainian, Spanish, Portuguese (Brazil), German, French,
  Italian, Turkish, Chinese (Simplified and Traditional), Japanese, Korean and Arabic. The UI
  follows the app language; sync runs regardless.
- **Private by design.** No telemetry, no analytics, no third-party servers of ours.

## Screenshots

Screenshots of the library, a game page and the statistics view live in
[`docs/assets/`](docs/assets/). They are captured from a stock Hermes Desktop with a public profile
and refreshed for each release; see [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for the checklist.

## Installation

### From GitHub

```bash
hermes plugins install NemoKing1210/hermes-backloggd
```

Then open **Settings → Plugins**, enable **Backloggd**, and run **Backloggd** from the sidebar or the
command palette. The plugin ships disabled by default so that no network request happens until you
opt in.

### Manual install

Copy the repository folder into your Hermes plugins directory and restart Hermes:

```bash
git clone https://github.com/NemoKing1210/hermes-backloggd
cp -r hermes-backloggd ~/.hermes/plugins/hermes-backloggd
```

Keep the folder name `hermes-backloggd`: the desktop bundle's `id` must match it.

### Desktop opt-in

The page registers at `/backloggd`, a **Backloggd** entry in the sidebar, four command-palette
commands and a composer button. If you prefer a quieter setup, turn off the composer button or the
whole page in **Settings → Plugins → Backloggd → Game page**.

## First run

1. Enable the plugin and open **Backloggd**.
2. Paste your Backloggd nickname or profile URL (`https://backloggd.com/u/<name>`).
3. The plugin previews the profile, shows the avatar and display name, and starts the first sync.
4. When the sync finishes, the library fills in. Empty profiles get an empty state, not an error.

Your profile must be **public**. Private profiles cannot be read and are reported as such.

## Settings

| Section           | What it controls                                                                                                                                                                                                      |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Account**       | Nickname or profile link, preview, change account, re-sync, sign out of the local library                                                                                                                             |
| **Profile**       | Create the Backloggd librarian Hermes profile (role, memory, icon, Bot Mode title) or link an existing profile; apply the persona with backups, unlink                                                                |
| **Library**       | Preset and layout (card width, gap, card and cover corners, cover shape), what each card shows, sidebar section visibility and order, and the default section, sort, view and page size                               |
| **Game page**     | Which blocks appear: Backloggd data, How Long To Beat, Steam, screenshots, Metacritic, similar games, series, personal, composer button; details inside the blocks, similar-games and series limits, and what to play |
| **Statistics**    | Which statistics cards appear, and the size limits for the top, genre, year and series lists                                                                                                                          |
| **Prices**        | Show native store price, store region, store language, currency conversion and target currency                                                                                                                        |
| **Notifications** | Gateway digest toggle, send time, daily/weekly schedule and weekday, delivery target, what-to-play and stale-library toggles, preview and test message                                                                |
| **Data & sync**   | Auto-sync schedule, staleness window, metadata batch size, request delay, page cap, caches, library export (JSON/CSV) and wishlist `.ics`, JSON/CSV import with preview, backups, trash and quarantined files         |
| **About**         | Version, license, repository link, data path, diagnostics                                                                                                                                                             |

The library defaults apply the next time the library opens; the toolbar keeps a per-device
view, sort and page-size choice. All settings are stored as versioned JSON in the plugin's data
directory and normalized on load, so hand edits and older versions never break the page.

## Chat

```
/games                 what is in your library
/games help            list the available subcommands
/games status          sync state, account, last sync
/games setup <user>    connect a different profile
/games sync            start a sync
/games lang ru         set the language used for chat replies
/games top 10          your ten highest-rated games
/games suggest 5       what to play next
/games backlog         list a section (playing, backlog, wishlist, completed, dropped)
/games hades           search your library
```

Russian aliases work for common subcommands (`статус`, `помощь`, `синхронизация`, `язык`, `топ`,
`посоветуй`, `бэклог`, `пройдено`, …).

### Natural language with Hermes agent tools

The plugin registers eleven Hermes tools in the `backloggd` toolset (`backloggd_status`,
`backloggd_list`, `backloggd_game`, `backloggd_stats`, `backloggd_suggest`, `backloggd_top`,
`backloggd_sync`, `backloggd_setup`, `backloggd_lang`, `backloggd_log`, `backloggd_pending`),
declared under `provides_tools` in `plugin.yaml`. The Hermes agent — including the Telegram gateway bot — can answer questions such as
“What should I play next?” or “Do I own Hollow Knight?” and call `backloggd_setup` or
`backloggd_sync` when the library needs connecting or refreshing. Tool handlers always return
structured JSON and never raise.

Errors come back as structured codes translated by the client, never as raw tracebacks.

## Privacy and network

The plugin talks only to these hosts, and only when you ask it to:

| Host                                | Why                                                                                                                                       |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `backloggd.com` (and its image CDN) | public profile/library/game pages, covers, screenshots, Metacritic score; authenticated log writes only after an explicit session connect |
| `store.steampowered.com`            | price, review summary, screenshots                                                                                                        |
| `steamspy.com`                      | Steam App ID lookup by title                                                                                                              |
| `howlongtobeat.com`                 | completion-time estimates                                                                                                                 |
| `open.er-api.com`                   | exchange rates, only if currency conversion is enabled                                                                                    |

Public reads send no credentials. If you connect a Backloggd session in **Settings → Backloggd →
Account** (Hermes browser or a pasted Cookie header), its cookies stay in the local plugin data
directory (`session.json` / `auth-cookies.txt`, restricted to your user) and are sent only to
`backloggd.com` for the writes you trigger. Your library, settings and caches stay in
`~/.hermes/plugin-data/hermes-backloggd/` (or the active Hermes profile's data directory) and can
be deleted at any time from **Settings → Data & sync**.

See [SECURITY.md](SECURITY.md) for the threat model and how to report a vulnerability.

## Development

Requirements: Python 3.11+, Node 20+, and [`just`](https://github.com/casey/just) (optional but
convenient).

```bash
just setup       # pip install -e ".[dev]" && npm ci
just build       # rebuild desktop/plugin.js from desktop/src/
just test        # pytest + node --test
just lint        # ruff + eslint
just fmt         # ruff format + prettier
just i18n        # locale key parity check
just preview     # browser preview sandbox (live-reloading, demo data)
just ci          # everything CI runs
```

`desktop/plugin.js` is a committed artifact. Change `desktop/src/`, run `just build`, and commit
both; CI fails if the bundle is stale.

For UI work without Hermes, `npm run preview` serves the real desktop page and backend against demo
scenarios at `http://127.0.0.1:4173`; `npm run preview:build` emits a static playground used by the
GitHub Pages workflow. See [preview/README.md](preview/README.md).

Read [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for the full workflow,
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for how the halves fit together, and
[docs/API.md](docs/API.md) for the HTTP surface.

## Contributing

Contributions are welcome — bugs, translations, new blocks, documentation. Start with
[CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Translation
updates are especially easy: edit `locales/<code>.json`, keep the key set identical to
`locales/en.json`, run `just i18n`.

## Migrating from the old plugin

The pre-rewrite `backloggd-games` plugin kept a single `workspace/backloggd/backloggd_cache.json`.
On the first `setup` for the same nickname, this plugin imports that cache once, so your library is
there before the first sync. Disable the old plugin before enabling this one — both register a
`/games` command. Details in [CONTRIBUTING.md](CONTRIBUTING.md#migrating-from-the-old-plugin).

## License

[MIT](LICENSE) © 2026 NemoKing1210.

## Acknowledgements

- [Backloggd](https://backloggd.com) for the public library data.
- [Steam](https://store.steampowered.com), [SteamSpy](https://steamspy.com),
  [How Long To Beat](https://howlongtobeat.com) and [Metacritic](https://www.metacritic.com) for the
  community metadata.
- The Hermes Agent team for the plugin SDK and UI kit.
