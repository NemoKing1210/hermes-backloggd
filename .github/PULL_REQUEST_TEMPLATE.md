# Pull request

## What changed

<!-- One or two sentences. Link the issue this closes. -->

Closes #

## Why

<!-- The problem this solves, and why this approach. -->

## How it was tested

- [ ] `just ci` (or the equivalent: `pytest`, `npm test`, `npm run lint`, `npm run format:check`,
      `npm run i18n:check`, `npm run build:check`)
- [ ] New behavior has a test that failed before the change
- [ ] Checked manually in Hermes Desktop (describe what you clicked)

<!-- Manual checks: onboarding, library, game page, stats, settings, language switch, cancelled sync. -->

## Checklist

- [ ] `desktop/plugin.js` is rebuilt if `desktop/src/` changed
- [ ] Locale keys added to `locales/en.json` **and** `desktop/src/lib/ui.js`, translated in all
      thirteen other catalogs, `npm run i18n:check` passes
- [ ] Python runtime code still imports only the standard library
- [ ] No hardcoded account, absolute path, currency or UI language
- [ ] Commits follow conventional commits and are focused
- [ ] Documentation updated if behavior or settings changed

## Screenshots or recordings

<!-- For UI changes, before/after helps a lot. -->
