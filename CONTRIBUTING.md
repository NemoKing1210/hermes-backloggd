# Contributing to hermes-backloggd

Thanks for helping. This document covers the workflow, the rules that CI enforces, and the parts of
the plugin that are easiest to break.

By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

## Getting set up

```bash
git clone https://github.com/NemoKing1210/hermes-backloggd
cd hermes-backloggd
just setup          # or: python -m pip install -e ".[dev]" && npm ci
just ci             # the same checks CI runs
```

Requirements: Python 3.11+, Node 20+. `just` is optional; every recipe maps to the commands in the
[Justfile](Justfile).

## The two halves

| Half                      | Where                                | Rules                                                                                                                           |
| ------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| Agent + HTTP API (Python) | `__init__.py`, `dashboard/`          | Standard library only at runtime. No `requests`, `httpx`, `bs4`, `pydantic`, `yaml`, `dateutil`. FastAPI is provided by Hermes. |
| Desktop UI (JavaScript)   | `desktop/src/` → `desktop/plugin.js` | Imports only `@hermes/plugin-sdk`, `react` and `react/jsx-runtime`. No JSX on disk — the sources use the SDK's `jsx()` helpers. |

The desktop bundle is **built and committed**. Edit `desktop/src/`, run `just build`, and commit
`desktop/plugin.js` in the same commit. CI runs `npm run build:check` and fails if the bundle does
not match the sources.

## Tests come first

This repository is developed test-first: a failing test, then the smallest change that makes it
pass, then a commit. PRs that add behavior without a test that would have caught it are sent back.

```bash
just test           # pytest + node --test
just lint           # ruff check + eslint
just fmt            # ruff format + prettier (writes)
```

Test layout:

- `tests/python/` — backend, scraping parsers, storage, API routes (pytest, `pythonpath=dashboard`)
- `tests/js/` — pure helpers, bundle shape, locale parity (Node's built-in test runner)

## Adding or changing strings

Every user-facing string lives in `locales/*.json`, one nested JSON file per language. There are
exactly fourteen: `en, ru, uk, es, pt, de, fr, it, tr, zh, zh-hant, ja, ko, ar`. `en` is canonical.

1. Add the key to `locales/en.json` **and** to the English fallback map in `desktop/src/lib/ui.js`
   (the map is what renders before a catalog update lands).
2. Translate it in all thirteen other catalogs. Keep `{placeholders}` byte-identical.
3. Keep brand names (`Backloggd`, `Steam`, `How Long To Beat`, `Metacritic`) untranslated.
4. Preserve each language's plural categories as they appear in `en.json`.
5. Run `npm run i18n:check` — it fails on a missing key, an unknown key or a changed placeholder set.

`pt` is Brazilian Portuguese. There is no `pt-br` and no `pl`. Full details in [docs/I18N.md](docs/I18N.md).

## Scraping changes

Backloggd markup changes without notice. When a page stops parsing:

1. Capture a fixture: save the real HTML under `tests/python/fixtures/` with a descriptive name.
2. Write a failing test that parses it through the same code path the app uses.
3. Fix the parser so the test passes, keeping the tolerant fallbacks for optional fields.

Never let a parse failure crash a sync: an unreadable page must degrade to a structured
a structured error (for example `parse_error` or `write_failed`) and leave the previous library untouched. See [docs/SCRAPING.md](docs/SCRAPING.md).

## Adding a locale

The set of fourteen is fixed by the spec. Adding a fifteenth is a design change: open an issue
first, then add the catalog, the import in `desktop/src/i18n.js`, the language label, and the
parity test expectation in one PR.

## Commits and pull requests

- Conventional commits (`feat:`, `fix:`, `docs:`, `test:`, `chore:`, `refactor:`), one logical change
  per commit.
- Reference the issue you fix.
- Fill in the pull request template: what changed, why, how it was tested, and whether the bundle or
  locales changed.
- Keep the diff focused. Unrelated reformatting makes review harder and will be asked back.

The maintainer merges with a squash or a merge commit; either way the PR title becomes the commit
subject, so write it as one.

## Versioning and releases

Semantic versioning. The maintainer bumps `version` in `plugin.yaml`, `package.json`,
`package-lock.json`, `pyproject.toml` and `service.VERSION`, adds a
[CHANGELOG.md](CHANGELOG.md) entry, tags `vX.Y.Z`, and the release workflow builds a zip plus a
SHA-256 checksum.

## Migrating from the old plugin

The pre-rewrite `backloggd-games` plugin kept everything in
`$HERMES_HOME/workspace/backloggd/backloggd_cache.json`. On the first `setup` for the same nickname,
`dashboard/backloggd_games/migrate.py` reads that file once and imports the lists, order and
favorites into the new library format. It refuses to run when a library already exists, when the
owner nickname differs, or when the file is unreadable — in every case the plugin simply starts
empty instead of overwriting anything.

Because both plugins register `/games`, disable `backloggd-games` before enabling this one.
