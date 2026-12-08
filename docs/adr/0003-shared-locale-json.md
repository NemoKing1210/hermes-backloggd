# ADR 0003: One nested JSON catalog per locale

- **Status:** Accepted
- **Date:** 2026-12-08

## Context

Both halves need the same user-facing strings: the desktop page renders them, and the `/games` chat
command writes a few sentences in the backend. The plugin ships fourteen languages.

Options:

1. **One nested JSON catalog per locale** in `locales/<code>.json`, dotted paths, shared by both
   halves.
2. **Strings inline in components** with a translation function that takes the English text as a key.
3. **A gettext-style catalog** (`.po`/`.mo`) or a translation platform export.

## Decision

Option 1: `locales/<code>.json`, nested objects addressed by dotted paths (`onboarding.title`),
loaded by the desktop bundle and by `dashboard/backloggd_games/i18n.py`.

## Consequences

**Good**

- One file per language is reviewable by a translator with no tooling: open `ru.json`, change text,
  open a pull request.
- Dot-paths read like namespaces (`settings.data.title`), so a large catalog stays navigable.
- Both halves can load the same file: the desktop bundle imports the JSON at build time, Python reads
  it at runtime with `json`.
- Plural categories are expressible as nested objects (`{one, few, many, other}`) and selected with
  `Intl.PluralRules`, without a custom format.
- A parity script can flatten, compare key sets and compare `{placeholder}` sets, which is exactly the
  failure mode that matters.

**Bad**

- English text appears twice: as the canonical catalog and as the `FALLBACK` map in
  `desktop/src/lib/ui.js` that keeps the UI readable while a catalog update lands. Adding a string
  means adding it in both places, which is easy to forget — the parity check only compares catalogs,
  so the test suite guards the fallback separately.
- JSON cannot express translator comments or context. A key that needs explanation gets an entry in
  `docs/I18N.md` or a carefully chosen name.
- Long strings need manual line wrapping in the UI; JSON has no plural-with-gender constructs.

**Rejected because**

- Inline English keys make the code harder to read, make large-scale translation error-prone, and
  cannot serve the Python half without duplicating the source strings into a catalog anyway.
- gettext tooling adds a build step and binary `.mo` files, and is unfamiliar to most plugin
  contributors.

The invariant: **the key set and the placeholder set are identical across all fourteen catalogs**,
enforced by `npm run i18n:check` in CI.
