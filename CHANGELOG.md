# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.5.0] - 2026-12-17

### Added

- Authenticated Backloggd session connection from the Hermes internal browser via CDP or a pasted
  Cookie header, with local session metadata and a `0600` cookie jar excluded from exports/backups.
- Real Backloggd log writes and removals (`/writes`, `/pending`, `backloggd_log`, `backloggd_pending`)
  with optional `writes.confirmBots` confirmation, CSRF refresh, read-back reconciliation and sync
  write-sequence protection.
- Desktop connection/pending/game-action controls, add-game form, preview backend parity and
  localization of all new strings.
- Skeleton loading states and preview presets (since 1.4.0).
- Personal notes now open in a modal from a note button in the game hero.
- Preview parity for mocked history diffs, insights, budgets, notifications and file exports.

### Changed

- Redesigned the Stats page with an overview strip, status mix bar, unified column/bar charts,
  history sparkline and top-rated shelf.
- Redesigned the Library page around a collection summary rail, header with sync summary and
  search/sort/view controls, a "Now playing" and Favorites spotlight, cleaner cards/list rows and
  a denser responsive grid.
- Reworked the screenshot gallery with zoom/pan controls, keyboard navigation, centered thumbnail
  strip and a dedicated dialog layout.
- Refined similar-games cards and several settings/data screens; fixed dark-theme textarea contrast.
- Formatted the repository to pass the ruff/Prettier CI gates and refreshed the desktop bundle.

### Fixed

- Hardened auth session swap, mutation retries, sync/write serialization, ambiguous game
  resolution, post-write read-back handling, history snapshots, Steam/HLTB cache keys and
  non-Latin title normalization.
- Fixed empty-sync overwrite protection, HTTP charset/retry handling, path traversal validation,
  Steam FX cache keys and several frontend state/error-handling issues found in the audit.
- Documentation and security policy now reflect authenticated writes, stored session secrets and
  local private overlay data.

## [1.4.0] - 2026-12-17

### Added

- Plugin icon in the desktop page header, the READMEs and the preview, with the resized header copy
  embedded in the bundle.

### Changed

- Page size is configured only in Settings → Library; the duplicate "Per page" selector is gone from
  the library pagination bar and the unused `library.page_size` string from all 14 catalogs.

## [1.3.0] - 2026-12-17

### Added

- Hermes agent tools in the `backloggd` toolset (`backloggd_status`, `backloggd_list`,
  `backloggd_game`, `backloggd_stats`, `backloggd_suggest`, `backloggd_top`, `backloggd_sync`,
  `backloggd_setup`, `backloggd_lang`) so natural-language requests work in Hermes chats,
  including the Telegram gateway bot. Handlers always return structured JSON and declare schemas
  in `plugin.yaml`.
- Shared `actions.py` layer for locale resolution, filter validation, game lookup, suggestions,
  language switching and sync start, used by both `/games` chat replies and agent tools.
- `/games help` and Russian aliases for common chat subcommands (`статус`, `помощь`, `справка`,
  `синхронизация`, `язык`, `топ`, `посоветуй`, section names and `аккаунт`).
- New localized errors `validation_error`, `game_ambiguous` and `storage_error`, plus `chat.help`
  in all 14 catalogs and the English fallback map.
- RTL direction for Arabic on the page, onboarding and settings roots, with logical CSS
  properties for offsets and alignment.
- An accessibility source test suite (`tests/js/a11y.test.js`) and an RTL test suite
  (`tests/js/rtl.test.js`), plus a Python coverage gate (80%) and a JavaScript coverage gate
  (85% lines/statements via c8) in CI.
- Background auto-sync worker honouring `data.autoSync` even when the desktop page is closed; it
  stops cleanly when Hermes switches profiles.
- Library history snapshots with added/completed/dropped/rating diffs, insights and a statistics
  history card, plus a How Long To Beat time-budget card.
- Local personal overlay per game (notes, tags, play queue, completion date) that survives syncs,
  exports with the library and supports a restoreable trash.
- JSON/CSV library import with preview, merge/replace modes, automatic rotating backups, backup
  restore/delete, CSV formula protection and a wishlist release `.ics`.
- Optional gateway notifications through Hermes cron with daily/weekly schedule, target, live
  preview and test message.
- Cross-process file locks and unique temporary files for JSON writes; diagnostics list
  quarantined files, backups and config/overlay/history errors.
- Preview adapters, settings sections, all 14 locales and SSR render tests for the new features.

### Changed

- Updated browser preview to `@nemoking/hermes-plugin-preview` 0.3.0.
- Config schema version 3 adds `notifications`, the `personal` game block and the `history`/`budget`
  statistics cards; older configs migrate on read.

### Fixed

- Unexpected API exceptions are logged with tracebacks and `OSError` returns a structured
  `storage_error` with a bounded reason.
- Hermes hot plugin updates drop stale `backloggd_games` modules in `plugin_api.py`, so new
  routes do not call the previous release until a restart.
- Quarantined corrupt JSON keeps up to three copies (`.corrupt`, `.corrupt.1`, `.corrupt.2`)
  instead of overwriting the first one.

## [1.2.0] - 2026-12-17

### Added

- Rebuilt the game page as a full-width bento layout with container-query breakpoints (1, 2 and 3
  columns). A personal hero shows the cover, title, statuses, own rating, favorite, franchise and
  summary facts (community rating, release year, main-story length).
- Screenshots moved into their own wide panel; similar games render as a card grid with larger
  covers, signal chips and match badges; series rows show covers.

### Changed

- Steam block now pairs price and reviews side by side and lays its facts out in a grid; Backloggd
  statistics gained a headline row, and HLTB metrics sit in tiles.
- Bento panels stretch to fill their row height, section labels sit tight above their panels, and
  the screenshots grid uses wider tracks.

### Fixed

- Card rating pills and favorite stars stay readable over posters, and the favorite star is now a
  larger shadowed icon with a dark drop shadow instead of a translucent disc.
- Missing or failed covers in the similar and series blocks keep their sized placeholder box.

## [1.1.2] - 2026-12-16

### Changed

- Updated browser preview to `@nemoking/hermes-plugin-preview` 0.2.0.

## [1.1.1] - 2026-12-16

### Added

- A browser preview sandbox (`npm run preview`, `just preview`) with a Storybook-style shell, real
  desktop UI and backend, shared demo scenarios (demo, bare, stale, empty), resizable viewport,
  themes, all 14 locales and keyboard shortcuts, plus a static build for GitHub Pages.
- A grouped, seven-section settings page: library layout and card contents, sidebar section
  visibility and order, per-block details on the game page, statistics card visibility and list
  limits, and the previously hidden request delay and page cap.
- Library defaults now apply the next time the library opens; saving one clears the matching
  local override.
- The store-price switch on the Prices page now controls the native Steam price.

### Fixed

- Browser preview now runs on the shared `@nemoking/hermes-plugin-preview` framework: the plugin
  keeps only its preview wiring and backend adapters (`preview/preview.js`,
  `preview/static-backend.js`, `preview/backend.py`, `preview/scenarios.json`) instead of copied
  shell, theme, SDK, server and build files, and the preview scripts delegate to `hermes-preview`.

## [1.1.0] - 2026-12-09

The desktop half moves onto the current Hermes design system, and the page becomes harder to
break: render errors stay contained, covers degrade cleanly, and navigation no longer loses the
user's place.

### Added

- The plugin ships its own stylesheet inside the bundle, namespaced with `hg-` classes, so the UI no
  longer depends on utility classes the app never scans in disk plugins.
- Page controls are projected into the Hermes page header, which now uses the full band instead of
  a tab-width cap; the account badge collapses by pane width rather than viewport width.
- A statistics page built from native tiles and charts: rating bands, histogram, genre donut, series
  table with labelled columns, and a top-rated podium.
- Error boundaries at page and game-section level. A failing block leaves the rest of the page
  usable, Retry resets it, and an open game can be left from the boundary.
- Covers fade in when decoded, keep their box with a fallback when the URL is dead, and load the
  first grid row eagerly at high priority.
- Continuity across navigation: the active tab, filters, view, sort and library scroll position
  persist, focus returns to the card that opened a game, and `/` focuses search.
- Ratings are coloured by the same bands the backend uses.
- How Long To Beat playtimes render as stat cells, Steam screenshots are keyboard reachable, recent
  titles are interactive, and sync age is formatted through the app locale.

### Changed

- Settings and onboarding are restyled on the Hermes kit, with the same behaviour behind them.

### Fixed

- Replaced theme variables that Hermes removed, and removed every colour literal from the desktop
  sources.
- The series table now labels its numeric columns.

## [1.0.0] - 2026-12-08

The rewrite. A universal plugin that works with any public Backloggd profile, in fourteen
languages, with no hardcoded account, paths or currency.

### Added

- Onboarding on first launch: nickname or profile link, preview with avatar and display name, first
  sync, and clear empty and error states.
- Library page with ten sections (all, playing, completed, backlog, wishlist, retired, shelved,
  abandoned, played only, favorites), rating filters, search, eleven sort modes, grid and list
  views, configurable card size and pagination.
- Game page with Backloggd metadata, community rating distribution, genres, platforms, developer,
  release date, playtime, screenshots with a keyboard viewer, How Long To Beat estimates, Steam
  price and reviews, Metacritic score, similar games and series order.
- Statistics page: totals, rated split, average rating, favorites, status mix, rating bands,
  histogram, top genres, series completion, top-rated and recently played.
- What-to-play suggestions from the backlog, the wishlist or both, each with a stated reason.
- Sync worker with progress, cancel, auto-sync (off, 6h, daily, weekly), staleness reporting and
  atomic cache writes that survive a failed or cancelled run.
- `/games` chat command with `status`, `setup`, `sync`, `lang`, `top`, `suggest` and free-text search.
- Settings pages: Account, Appearance, Game page blocks, Prices, Data, About — with versioned,
  normalized configuration.
- Export to JSON and CSV, cache clearing, and a diagnostics report.
- Fourteen locales with a key-parity check in CI.
- One-shot import of the pre-rewrite `backloggd-games` cache.
- Repository documentation, ADRs, issue and pull request templates, CI and a tag-driven release
  workflow with a SHA-256 checksum.

### Changed

- The plugin is now `hermes-backloggd`, self-contained, and disabled by default so that nothing
  touches the network until the user opts in.

### Removed

- Hardcoded account, display name and profile URL; absolute Windows paths; Russian-only copy;
  RUB-only currency; the unrelated `latex` and `markdown` conversion commands.

[Unreleased]: https://github.com/NemoKing1210/hermes-backloggd/compare/v1.1.2...HEAD
[1.1.2]: https://github.com/NemoKing1210/hermes-backloggd/releases/tag/v1.1.2
[1.1.1]: https://github.com/NemoKing1210/hermes-backloggd/releases/tag/v1.1.1
[1.1.0]: https://github.com/NemoKing1210/hermes-backloggd/releases/tag/v1.1.0
[1.0.0]: https://github.com/NemoKing1210/hermes-backloggd/releases/tag/v1.0.0
