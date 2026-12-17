# Development

## Requirements

- Python 3.11+ (3.12 supported)
- Node 20+ and npm
- Hermes Agent with the desktop app, for manual checks
- Optional: [`just`](https://github.com/casey/just)

## Setup

```bash
git clone https://github.com/NemoKing1210/hermes-backloggd
cd hermes-backloggd
python -m pip install -e ".[dev]"
npm ci
```

`.[dev]` installs pytest, ruff, PyYAML, FastAPI and httpx (the last two only so the API tests can
import the router; the runtime itself is standard library only).

## Commands

| Command                 | What it does                                                             |
| ----------------------- | ------------------------------------------------------------------------ |
| `just setup`            | `pip install -e ".[dev]"` + `npm ci`                                     |
| `just build`            | esbuild `desktop/src/index.js` → `desktop/plugin.js`                     |
| `just build-check`      | fails if the committed bundle differs from a fresh build                 |
| `just test-py`          | `python -m pytest -q --cov=backloggd_games --cov-fail-under=80`          |
| `just test-js`          | `node --test "tests/js/**/*.test.js"`                                    |
| `just test-js-coverage` | `npm run test:coverage` — c8 coverage gate (85% lines/statements)        |
| `just test`             | both suites                                                              |
| `just lint`             | `ruff check .` + `eslint`                                                |
| `just fmt`              | `ruff format .` + `prettier --write`                                     |
| `just i18n`             | `npm run i18n:check`                                                     |
| `just preview`          | `npm run preview` — browser preview sandbox                              |
| `just preview-build`    | `npm run preview:build` — static preview in `dist/preview/` (part of CI) |
| `just ci`               | build-check, lint, i18n, tests — exactly what CI runs                    |

Without `just`, run the underlying commands: `python -m pytest -q --cov=backloggd_games
--cov-fail-under=80`, `npm test`, `npm run test:coverage`, `npm run build`, `npm run lint`,
`npm run format:check`, `npm run i18n:check`.

## The desktop bundle

`desktop/plugin.js` is generated and committed. The build is deterministic:

```bash
npm run build          # writes desktop/plugin.js
npm run build:check    # exits 1 if it is stale
```

Rules for sources in `desktop/src/`:

- Import only `@hermes/plugin-sdk`, `react` and `react/jsx-runtime`. esbuild marks them external.
- No JSX syntax on disk. Use the automatic runtime's `jsx`/`jsxs` the way the existing modules do;
  esbuild's `jsx: 'automatic'` handles the transform for `.js` files that use it.
- No hex or `rgb()` colors — use the Hermes theme variables.
- Keep pure logic in `desktop/src/lib/` so it can be unit-tested without a renderer.

Commit `desktop/src/` and `desktop/plugin.js` together. A stale bundle is a CI failure.

## Tests

### Python

```bash
python -m pytest -q
python -m pytest tests/python/test_scraper.py -v
```

`pyproject.toml` sets `pythonpath = ["dashboard"]`, so tests import `backloggd_games` directly.
Live-network tests are not part of the suite: parsers are tested against captured fixtures in
`tests/python/fixtures/`.

### JavaScript

```bash
npm test
node --test tests/js/filters.test.js
```

Node's built-in runner, no framework. Tests cover pure helpers (`lib/`), the locale parity contract,
and the shape of the built bundle (id, imports, registration).

### Browser preview sandbox

For quick UI and behaviour checks without Hermes:

```bash
npm run preview        # http://127.0.0.1:4173, live-reloads on desktop/src edits
npm run preview:open   # same, opening the default browser
```

The sandbox is provided by the shared
[`@nemoking/hermes-plugin-preview`](https://github.com/NemoKing1210/hermes-plugin-preview)
framework (`hermes-preview` CLI). The plugin keeps only its adapters: `preview/preview.js` wires the
real desktop page and settings into the framework shell, `preview/backend.py` runs the real stdlib
Python service over a small local API against git-ignored `.preview-data/` and seeds the metadata,
HLTB and Steam caches from `preview/scenarios.json`, and `preview/static-backend.js` mirrors the
domain routes in the browser for static builds. The framework supplies the Storybook-style shell
(Explorer sidebar, canvas toolbar, Controls panel, width/zoom presets, themes, Codicons, 14 locales,
scenarios, focus mode, keyboard shortcuts, live reload and `localStorage` preferences). `Reset
scenario data` restores the seeded scenario. `npm run preview:build` produces a static build in
`dist/preview/` that `.github/workflows/pages.yml` deploys to GitHub Pages on pushes to `main`. See
[preview/README.md](../preview/README.md) for details.

### Manual checks in the desktop

1. Install the working copy as a plugin (`hermes plugins install <path-or-owner/repo>`, or copy the
   folder into `~/.hermes/plugins/hermes-backloggd`).
2. Enable it in **Settings → Plugins**.
3. Walk the onboarding with a real public profile, sync, open a game, open the statistics page, change
   every setting, switch the app language, and cancel a sync mid-run.

## Working with fixtures

Capture HTML from a real page and save it under `tests/python/fixtures/` with a name that says what
it is (`profile_public.html`, `list_played_page2.html`, `anubis_challenge.html`). Keep fixtures small
enough to read in review; strip analytics and unrelated markup if it helps. Never commit a fixture
containing private data.

## Plugin data during development

The plugin writes to `plugin_data_dir("hermes-backloggd")`, normally
`~/.hermes/plugin-data/hermes-backloggd/`. Delete that directory to reset onboarding, or set
`HERMES_HOME` to a scratch directory to keep development isolated. A `config.json`, `library.json`
and `state.json` there are safe to hand-edit while debugging — they are normalized on read.

## Debugging

- **`/games status`** in chat reports sync state and the configured account.
- **`GET /diagnostics`** (or **Settings → About → Diagnostics**) lists versions, paths, cache presence flags and
  whether the old `backloggd-games` plugin is still installed.
- **Structured errors** carry a code; find it in `locales/en.json` under `errors.` to see the intended
  copy, then look for where the code is raised in `dashboard/backloggd_games/`.
- **Sync problems** are logged to the Hermes log; the last error is kept in `state.json`.

## Release

1. Update `CHANGELOG.md`.
2. Bump `version` in `plugin.yaml`, `package.json`, `package-lock.json`, `pyproject.toml` and
   `dashboard/backloggd_games/service.py` (`VERSION`) — keep all five equal.
3. Commit, tag `vX.Y.Z`, push the tag.
4. The [`release` workflow](../.github/workflows/release.yml) re-runs CI, builds
   `hermes-backloggd-vX.Y.Z.zip` without tests, scripts, node_modules or `docs/superpowers`, writes
   `SHA256SUMS`, and publishes the GitHub release.
