import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../../desktop/src/${path}`, import.meta.url), 'utf8')

test('page and settings roots follow the locale direction', () => {
  const app = read('pages/App.js')
  assert.match(app, /import\s+\{[^}]*isRtlLocale[^}]*\}\s+from\s+'\.\.\/i18n\.js'/)
  assert.match(app, /const dir = isRtlLocale\(locale\) \? 'rtl' : 'ltr'/)
  assert.match(app, /className: 'hg-page',\s*dir,/)
  assert.match(app, /jsx\(Onboarding, \{[\s\S]*?dir,/)

  const onboarding = read('pages/Onboarding.js')
  assert.match(onboarding, /export function Onboarding\(\{[\s\S]*?dir/)
  assert.match(onboarding, /className: 'hg-onboard',\s*dir,/)

  const settings = read('pages/SettingsPage.js')
  assert.match(settings, /import\s+\{[^}]*useI18n[^}]*\}\s+from\s+'@hermes\/plugin-sdk'/)
  assert.match(settings, /isRtlLocale/)
  assert.match(settings, /dir:\s*isRtlLocale\(locale\) \? 'rtl' : 'ltr'/)
})

test('styles use logical properties instead of physical left and right', () => {
  const css = read('styles.css')
  assert.doesNotMatch(css, /(^|[^-\w])(?:left|right):\s*/m)
  assert.doesNotMatch(css, /\b(?:margin|padding|border)-(?:left|right)\b/)
  assert.doesNotMatch(css, /\b(?:margin|padding|border)-inset-/)
  assert.doesNotMatch(css, /text-align:\s*(?:left|right)\b/)
  assert.match(css, /inset-inline-start:/)
  assert.match(css, /inset-inline-end:/)
  assert.match(css, /text-align:\s*start/)
})
