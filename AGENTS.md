# AGENTS.md

Guidance for AI coding agents working in this repository. Humans will find
[CONTRIBUTING.md](CONTRIBUTING.md) friendlier; the rules are the same.

## What this repository is

A Hermes Agent plugin with two halves in one folder:

- **Python** (`__init__.py`, `dashboard/`) — the `/games` command and the HTTP API mounted at
  `/api/plugins/hermes-backloggd/`, backed by the standard-library-only `dashboard/backloggd_games/`
  package. FastAPI is provided by Hermes, never pinned at runtime.
- **JavaScript** (`desktop/src/`) — the desktop page, bundled by esbuild into the committed
  `desktop/plugin.js`.

Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) before changing either half.

## Non-negotiable rules

1. **Tests first.** Write the failing test, watch it fail for the right reason, then implement.
   `just test` must be green before a commit.
2. **Python runtime is stdlib-only.** Do not import `requests`, `httpx`, `bs4`, `pydantic`, `yaml`
   or `dateutil` from `dashboard/backloggd_games/`. Dev extras live in `[project.optional-dependencies]`.
3. **The desktop bundle is committed.** After changing `desktop/src/`, run `just build` and commit
   `desktop/plugin.js`. CI fails when it is stale (`npm run build:check`).
4. **The desktop half imports only** `@hermes/plugin-sdk`, `react` and `react/jsx-runtime`. No JSX
   in the sources — use `jsx()` / `jsxs()` from `react/jsx-runtime`, as the existing files do.
5. **No hardcoded account, path, currency or language.** Account data comes from onboarding, paths
   from `dashboard/backloggd_games/paths.py`, currency from the config, language from the app locale.
6. **Locales stay in lockstep.** Any new UI string goes into `locales/en.json` and the English
   fallback map in `desktop/src/lib/ui.js`; then `npm run i18n:check` must pass. The locale set is
   exactly `en, ru, uk, es, pt, de, fr, it, tr, zh, zh-hant, ja, ko, ar`.
7. **Atomic writes only.** All JSON persistence goes through `storage.write_json_atomic` /
   `JsonStore`. Caches must tolerate corruption and older schemas.
8. **No network at import time.** Everything remote happens inside a request handler or the sync
   worker thread.
9. **UI uses the Hermes kit and theme variables.** No hex or `rgb()` literals in `desktop/src/`.
10. **Errors are structured.** The backend raises `PluginError` with a code (`errors.<code>` in the
    catalogs); the frontend translates. Never return a localized sentence from the API.

## Commands

```bash
just setup        # pip install -e ".[dev]" && npm ci
just build        # rebuild desktop/plugin.js
just build-check  # verify the committed bundle is current
just test         # pytest + node --test
just lint         # ruff check + eslint
just fmt          # ruff format + prettier
just i18n         # locale parity
just preview      # browser preview sandbox (http://127.0.0.1:4173)
just ci           # everything CI runs
```

On Windows without `make`/`just`, run the underlying commands directly:
`python -m pytest -q`, `npm test`, `npm run build`, `npm run lint`, `npm run i18n:check`.

## Releasing

A release is driven by a git tag. The version is written in several places and all of them must
agree; editing one is never enough.

1. **Pick the number with SemVer.** MAJOR for a breaking change to stored data or to a public route,
   MINOR for a new feature, PATCH for fixes only.
2. **Update the tests first.** `tests/python/test_service.py` asserts the version the health endpoint
   reports, and `tests/python/test_manifest.py` asserts that every version source agrees. Change the
   expectation, run it, watch it fail, then bump the sources.
3. **Bump every version source:**
   - `plugin.yaml` (`version:` — this is what Hermes shows in the plugins list),
   - `package.json` and `package-lock.json` (`npm install --package-lock-only` rewrites the lockfile),
   - `pyproject.toml`,
   - `dashboard/backloggd_games/service.py` (`VERSION`, reported by health and diagnostics).
4. **Add a `CHANGELOG.md` entry** under `## [x.y.z] - YYYY-MM-DD`, in Keep a Changelog sections,
   leaving `## [Unreleased]` empty above it.
5. **Rebuild the bundle** (`just build`) if anything under `desktop/src/` changed, and commit it.
6. **Run the whole gate:** `just ci`, or on Windows `python -m pytest -q`, `npm test`,
   `npm run build:check`, `npm run lint`, `npm run i18n:check`.
7. **Commit as `chore(release): x.y.z`**, then tag the commit:
   `git tag -a vx.y.z -m "hermes-backloggd x.y.z"`.
8. **Pushing the tag publishes.** `.github/workflows/release.yml` runs the full suite from the tag,
   builds `hermes-backloggd-vx.y.z.zip` with `SHA256SUMS`, and creates the GitHub release. Push a
   tag only when the maintainer asks: a push is outward-facing and cannot be taken back.

Never move or re-point an existing tag — bump the version and create a new one. Never edit
`desktop/plugin.js` to fake a version; it is generated.

## Layout

```
__init__.py                      agent half: /games command
dashboard/plugin_api.py          FastAPI router (plugin-relative paths)
dashboard/backloggd_games/       stdlib backend package
  config.py  storage.py  paths.py
  scraper.py  anubis.py  library.py  sync.py
  stats.py  suggest.py  similar.py  actions.py  agent_tools.py  migrate.py
  enrich/    steam.py  hltb.py  meta.py
desktop/src/                     UI sources (bundled)
  index.js  api.js  state.js  i18n.js
  pages/  components/  blocks/  charts/  lib/
desktop/plugin.js                committed bundle — do not edit by hand
preview/                         preview adapters for @nemoking/hermes-plugin-preview (preview.js, backend.py, static-backend.js)
locales/*.json                   fourteen catalogs
tests/python/  tests/js/         test suites
scripts/                         build.mjs, i18n-check.mjs, lib/
docs/                            architecture, API, scraping, i18n
```

## Definition of done

- The new behavior has a test that failed before the change.
- `just ci` is green (or the equivalent commands on Windows).
- `desktop/plugin.js` is rebuilt if `desktop/src/` changed.
- Locales are in sync if any string changed.
- The commit message follows conventional commits and explains *why*.
