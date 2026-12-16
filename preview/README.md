# Browser preview sandbox

A local, browser-based test bench for the desktop half of the plugin. It runs the real plugin UI
and the real stdlib Python backend (with demo libraries, simulated sync and seeded enrichment
caches) outside Hermes, so you can iterate on layout, themes, locales, narrow panes and dialogs
without installing the plugin.

The shell is modelled on Storybook: an **Explorer** sidebar for the plugin views and data scenarios,
a **canvas toolbar** and resizable viewport in the middle, and a **Controls** panel on the right for
canvas, appearance and content settings.

## Start

```bash
npm run preview        # or: just preview
# optional: open the default browser automatically
npm run preview:open
```

The server prints a URL (default `http://127.0.0.1:4173`; if the port is busy it picks the next free
one). Keep it running while you edit `desktop/src/` or `preview/`: the bundle rebuilds automatically
and the page reloads.

Press `Ctrl+C` to stop both the dev server and the preview API.

## What is included

- **Real plugin UI** — `desktop/src/pages/App.js`, `SettingsPage.js`, the library, game and stats
  views, and `desktop/src/styles.css` are bundled with the same esbuild pipeline as the plugin, with
  `@hermes/plugin-sdk` aliased to `preview/sdk.js`, a small mock of the Hermes components
  (`Button`, `Badge`, `Tip`, `Tabs`, `Dialog`, `ListRow`, `ToggleRow`, `SegmentedControl`, etc.).
- **Real Python backend** — `preview/api.py` serves the plugin REST routes over stdlib HTTP using
  `backloggd_games.service.Service` (config, library index, stats, similarity, suggestions,
  export, diagnostics) against `.preview-data/`. No network is used: metadata, HLTB and Steam
  responses are seeded into the real caches, and sync is simulated in memory.
- **Test scenarios** — in the Explorer sidebar or the Controls panel:
  - `demo` — 32 games across every section, ratings, favorites and series, with full Backloggd
    metadata, How Long To Beat and Steam data.
  - `bare` — five games with no enrichment caches, exercising the empty metadata, HLTB and Steam
    blocks.
  - `stale` — the demo library synced 45 days ago with auto-sync off, showing the stale banner and
    manual refresh.
  - `empty` — no account and no library; paste any nickname or profile link to walk through
    onboarding and the simulated sync.
- **Storybook-style shell**:
  - **Explorer sidebar** — plugin views (`Library & stats`, every Settings section), data scenarios
    with short descriptions, and a `Reset scenario data` action.
  - **Canvas toolbar** — breadcrumb, active scenario, width step buttons, dimension readout, width
    preset icons and zoom controls.
  - **Resizable canvas** — drag the left/right, bottom or corner grips to resize; the window shows a
    live `width × height · zoom` HUD while dragging.
  - **Controls panel** — width presets (`340`, `480`, `720`, `1024`, `1280`, `Fit`), numeric and
    slider width, Fit shortcut, height presets/custom height, zoom (`50–200%`), canvas background
    (`Plain`, `Dots`, `Grid`), window frame toggle, theme (`Light`, `Dark`, `Auto` — follows the
    system preference and updates live when it changes), all 14 locales, scenario picker, reset
    scenario, copy preview link and reset preferences.
  - **Focus mode** — hides all chrome and fills the page with the preview window (`F` to toggle,
    `Esc` to exit).
  - **Keyboard shortcuts** — `B` sidebar, `C` controls, `[` / `]` width presets, `−` / `+` width by
    20 px, `T` light/dark theme, `F` focus mode, `?` shortcut list, `Esc` close/exit.
  - **Persistent state** — theme, viewport, zoom, background, locale and panel state are saved in
    `localStorage` and reflected in the URL query string, so a copied link reproduces the exact
    preview.
- **Plugin icon** — the toolbar and browser tab share `docs/assets/plugin-icon.png` (configured in
  `preview/config.json`).
- **Persistent data** — changes you make in the UI (settings, account, cache clearing) persist in
  `.preview-data/` while the sandbox runs, until you press `Reset scenario data` or change scenario.
  Starting the server seeds the selected scenario fresh. Both `.preview-data/` and `preview/.build/`
  are git-ignored.
- **Shared scenarios** — `preview/scenarios.json` holds the demo games and the scenario definitions;
  both the Python API and the static browser backend read it.

## Static build (GitHub Pages)

`npm run preview:build` emits a self-contained static site in `dist/preview/` (git-ignored):

```bash
npm run preview:build
# preview the built site locally with any static server, for example:
npx serve dist/preview
```

The build bundles `preview/main.js` with esbuild and points it at `preview/static-api.js` instead
of the Python dev API: the same demo scenarios, library calculations, edits, export and simulated
sync run entirely in the browser and persist in `localStorage`. Asset URLs are relative, so the
site works under a repository subpath such as `https://<owner>.github.io/<repo>/`.

`.github/workflows/pages.yml` builds this folder on every push to `main` (and on manual dispatch)
and deploys it with the official GitHub Pages actions. To publish it once, open
**Settings → Pages** in the repository and set **Source** to **GitHub Actions**.

## Things to try

- Browse sections, search, filter by rating or favorites, sort, switch grid/list and paginate.
- Open a game and check the Backloggd metadata, Steam block (screenshots open the viewer), HLTB,
  similar games and series blocks; press **Refine** to exercise prefetch.
- Switch to **Stats** and toggle cards/limits in **Settings → Statistics**.
- Walk the **empty** scenario: enter `@any_player`, see the preview, start a sync and cancel one
  mid-run.
- Change Settings → Library layout and card options, theme and locale, and resize the preview window
  down to `340px` to see the responsive header, rail and toolbar.
- Clear caches in **Settings → Data**, export JSON/CSV, and check **About → Diagnostics**.
- Try focus mode (`F`), the dots/grid canvas backgrounds, zoom, and the dark/system themes.

## Files

| File | Purpose |
| --- | --- |
| `preview/config.json` | Plugin identity for the shell: title, subtitle, icon, API base and storage key |
| `preview/scenarios.json` | Shared demo games, scenario definitions and FX rates |
| `preview/index.html` | Static page shell |
| `preview/main.js` | Plugin wiring: API bridge, views, locales, scenarios and story renderer |
| `preview/shell.js` | Generic Storybook-style shell: sidebar, canvas toolbar, controls, resizing, shortcuts |
| `preview/shell.css` | Shell layout and control styles |
| `preview/lib/preferences.js` | DOM-free preference model, presets, URL query helpers and width/zoom stepping |
| `preview/sdk.js` | Mock `@hermes/plugin-sdk` primitives and query/i18n shims; `Codicon` uses the same `@vscode/codicons` font as Hermes |
| `preview/styles.css` | Light/dark theme tokens and mock primitive styles |
| `preview/state.js` | Shared atoms (locale, route, toasts) |
| `preview/api.py` | Stdlib HTTP API backed by the plugin service with seeded caches and simulated sync |
| `preview/static-api.js` | Browser-side mock backend for the static GitHub Pages build |
| `scripts/preview.mjs` | esbuild watcher, SSE live-reload server and API proxy |
| `scripts/build-preview.mjs` | Builds `dist/preview/` with the static backend for GitHub Pages |

## Notes

- The mock SDK approximates the Hermes primitive styling, not a pixel-perfect desktop host. Use it
  to verify layout, grouping, responsiveness, state handling, and dialogs; verify final native polish
  in Hermes Desktop itself.
- If `python` is not on `PATH`, set `PYTHON` to a Python 3.11+ executable before running the preview.
- The sandbox sets `HERMES_HOME` for its API process to a scratch folder under `.preview-data/` and
  never touches your real `~/.hermes` data directory.
