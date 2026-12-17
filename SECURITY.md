# Security policy

## Reporting a vulnerability

Please report security issues privately to **NemoKing1210** through
[GitHub's private vulnerability reporting](https://github.com/NemoKing1210/hermes-backloggd/security/advisories/new)
or by opening a minimal issue that asks for a private channel — never by posting exploit details in
a public issue.

You can expect an acknowledgement within seven days and a status update with a fix plan or a
reasoned decline within thirty days. Credit is given in the release notes unless you ask otherwise.

## Supported versions

| Version | Supported |
| ------- | --------- |
| 1.x     | Yes       |

Fixes ship to the latest 1.x release. The plugin has no LTS branch.

## Threat model

`hermes-backloggd` is a local plugin. It runs inside the Hermes process (Python) and inside the
Hermes Desktop renderer (JavaScript). It reads public web pages and can optionally use a
user-provided Backloggd session to write to the user's own library. The relevant risks are
therefore:

### Data leaving the machine

The plugin sends nothing you did not ask for. It has no telemetry, no analytics and no accounts
of its own. Outbound requests go only to these hosts:

| Host                     | Data sent                                                                                                   | When                                                              |
| ------------------------ | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `backloggd.com`          | profile nickname/slug in a URL, or the user's authenticated session cookie + CSRF token and log form fields | public reads; authenticated writes only after an explicit connect |
| `store.steampowered.com` | a game title or App ID in a URL                                                                             | when a game page shows the Steam block                            |
| `steamspy.com`           | a game title in a URL                                                                                       | Steam App ID lookup                                               |
| `howlongtobeat.com`      | a game title in a URL                                                                                       | when the HLTB block is requested                                  |
| `open.er-api.com`        | nothing but the request itself                                                                              | only if currency conversion is on                                 |

Public reads send no credentials. When the user connects a session (Hermes browser via CDP or a
manually pasted `Cookie` header), the plugin sends that session's cookies and CSRF token only to
`backloggd.com` and performs `POST /api/user/{id}/log/{game}` or
`DELETE /playthrough/{playthrough_id}` for explicit UI/agent actions (optionally gated by bot
confirmation). It never collects or sends the user's password.

### Untrusted input

Scraped HTML, JSON from Steam, SteamSpy, HLTB and the exchange-rate API, and files in the plugin data
directory are all treated as untrusted:

- HTML is parsed with tolerant regular expressions and typed helpers; a changed page yields a
  structured error or an empty result instead of a crash loop.
- Every parsed value is normalized (enums clamped to known sets, numbers range-checked, strings
  trimmed and length-capped) before it reaches the UI or storage.
- JSON files are read defensively; a corrupted or older-schema cache is ignored and reported as a
  diagnostic rather than raising.
- No scraped content is ever executed, evaluated or injected as HTML. The desktop half renders text
  through React and never uses `dangerouslySetInnerHTML`.

### Local state

Library, configuration and caches live in the plugin data directory
(`plugin_data_dir("hermes-backloggd")`, normally `~/.hermes/plugin-data/hermes-backloggd/`). Writes
are atomic (`os.replace` on a temporary file in the same directory), so a crash cannot leave a
half-written cache. When a session is connected, `session.json` stores session metadata and the
CSRF token, and `auth-cookies.txt` stores the Backloggd cookies; both are restricted to the current
user (mode `0600` where supported) and are excluded from exports, backups, diagnostics, profile
copies and API responses. `overlay.json` contains private personal notes/tags/dates and is also
excluded from profile copies by default. Session secrets can be removed immediately with
Disconnect or by deleting those two files.

### The desktop half

`desktop/plugin.js` imports only `@hermes/plugin-sdk`, `react` and `react/jsx-runtime`. It has no
network access of its own: every remote call goes through the Python half's HTTP API. The bundle is
built from `desktop/src/` by CI and checked for drift.

### Image and link targets

Cover and screenshot URLs come from Backloggd and Steam. The page renders them through `<img>` and
opens external links with `host.openExternal` after the user clicks them; it never navigates the
Hermes window to a remote origin.

## Scope

In scope: request forgery or SSRF introduced by the plugin, injection through scraped content,
path traversal in export or cache handling, unsafe deserialization, privilege issues in the Hermes
plugin registration, and dependency vulnerabilities in the shipped bundle.

Out of scope: the security of Backloggd, Steam, How Long To Beat, SteamSpy or Metacritic
themselves; issues that require an already-compromised machine; and reports that only demonstrate
rate limiting or scraping being possible at all — reading a public profile is the plugin's purpose.
