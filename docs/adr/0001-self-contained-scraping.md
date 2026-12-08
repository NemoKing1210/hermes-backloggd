# ADR 0001: Self-contained scraping instead of a companion service

- **Status:** Accepted
- **Date:** 2026-12-08

## Context

The plugin needs Backloggd data: a profile, its lists, play order, favorites, and per-game metadata.
The old plugin scraped Backloggd directly with ad-hoc code inside an agent command. The rewrite had
to choose how data reaches the plugin.

Three options were considered:

1. **Scrape Backloggd inside the plugin.** The Python half fetches pages, parses them, and caches the
   result locally.
2. **Call a hosted companion API.** A service maintained by the project fetches and normalizes data;
   the plugin is a thin client with an API key.
3. **Ask the user for an export.** The user exports their library from Backloggd by hand and imports
   the file.

## Decision

Option 1: the plugin scrapes Backloggd itself, in the Python half, with the standard library only.

## Consequences

**Good**

- Installation is one command: no sign-up, no key, no third-party outage to inherit.
- The plugin stays honest about what it is: a local reader of public pages, with the same privacy
  posture as a browser tab.
- The parsing and caching logic is testable offline against fixtures.
- It is genuinely open source: the whole data path ships in the repository.

**Bad**

- Backloggd can change its markup at any time. Every parser needs tolerant fallbacks and fixture
  tests, and a breakage is our bug to fix quickly.
- Scraping is rate-limited by politeness, not by an API quota; a large library takes a while on the
  first sync.
- The Anubis proof-of-work challenge has to be solved client-side (see ADR 0002's sibling concerns in
  `docs/SCRAPING.md`).

**Rejected because**

- A hosted service would make the plugin dependent on infrastructure the project cannot promise to
  run forever, and would move the user's library data off their machine.
- A manual export is a poor first-run experience and Backloggd does not offer a stable export format.

If Backloggd ever publishes an official read API, this decision should be revisited: the scraper is
behind `scraper.py` and `enrich/`, so swapping the data source would not touch the UI.
