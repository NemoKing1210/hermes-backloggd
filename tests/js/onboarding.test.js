import { test } from 'node:test'
import assert from 'node:assert/strict'
import { nextOnboardingStep, validateAccountInput } from '../../desktop/src/lib/onboarding.js'
import { makeT } from '../../desktop/src/lib/ui.js'

test('step selection', () => {
  assert.equal(nextOnboardingStep({ configured: false, hasLibrary: false }), 'connect')
  assert.equal(nextOnboardingStep({ configured: true, hasLibrary: false }), 'sync')
  assert.equal(nextOnboardingStep({ configured: true, hasLibrary: true }), 'ready')
})

test('input validation accepts usernames and links, rejects garbage', () => {
  assert.ok(validateAccountInput('NemoKing'))
  assert.ok(validateAccountInput('https://backloggd.com/u/x/'))
  assert.ok(!validateAccountInput('user name'))
  assert.ok(!validateAccountInput('https://evil.test/u/x'))
  assert.ok(!validateAccountInput(''))
})

test('makeT uses the catalog when translated and the English fallback otherwise', () => {
  const catalog = { 'app.title': 'Backloggd' }
  const t = makeT((key) => catalog[key] ?? key)
  assert.equal(t('app.title'), 'Backloggd')
  assert.equal(t('onboarding.connect'), 'Continue')
  assert.equal(t('library.stale', { when: '2 h ago' }), 'Library synced 2 h ago')
})
