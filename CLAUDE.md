# CLAUDE.md

Project instructions for Claude Code. [AGENTS.md](AGENTS.md) holds the binding rules and this file
does not repeat them — read it first, then [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) before
touching either half of the plugin.

## Orientation

- `__init__.py` + `dashboard/` — the Python half: `/games` chat command and the FastAPI router.
  Runtime code in `dashboard/backloggd_games/` is **stdlib-only**.
- `desktop/src/` — the desktop page, bundled by esbuild into the committed `desktop/plugin.js`.
  Change the sources, run the build, commit the bundle; never edit the bundle by hand.
- `locales/*.json` — fourteen catalogs, kept in lockstep; new strings also go into the English
  fallback map in `desktop/src/lib/ui.js`.

## Commands (Windows, no `just`/`make`)

```bash
python -m pytest -q          # Python tests
npm test                     # JS tests
npm run build                # rebuild desktop/plugin.js
npm run build:check          # fail if the bundle is stale
npm run lint                 # eslint
npm run i18n:check           # locale parity
npm run preview              # browser preview sandbox
npm run preview:build        # static preview for GitHub Pages
```

The full gate is `just ci`, or all of the above on Windows. A change is not done until it is green.

## Releasing

The release procedure is in [AGENTS.md](AGENTS.md#releasing): bump `plugin.yaml` (Hermes displays
this one), `package.json`, `package-lock.json`, `pyproject.toml` and `VERSION` in
`dashboard/backloggd_games/service.py`, add a `CHANGELOG.md` entry, rebuild the bundle, run the gate,
commit `chore(release): x.y.z`, then create the annotated tag `vx.y.z`.

Pushing the tag triggers the GitHub release workflow, so **do not push tags, push to a shared
branch, or publish a release unless the maintainer explicitly asks**. A local tag is fine when asked
for; a push is outward-facing.

## Repository conventions

- Author, maintainer, repository and security-contact links use **NemoKing1210**
  (<https://github.com/NemoKing1210>).
- `docs/superpowers/` and `.superpowers/` are local working artifacts and are git-ignored. Never
  commit them; never remove them from `.gitignore`.
- Tests come first: write the failing test, watch it fail for the right reason, then implement.
