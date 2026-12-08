# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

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
