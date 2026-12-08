import { test } from 'node:test'
import assert from 'node:assert/strict'
import { patchFor, isAccountChange, presetValues } from '../../desktop/src/lib/settings.js'

test('patch shape per section', () => {
  assert.deepEqual(patchFor('appearance', { gap: 4 }), { appearance: { gap: 4 } })
  assert.deepEqual(patchFor('prices', { convert: true }), { prices: { convert: true } })
})

test('account change detection is case-insensitive', () => {
  assert.ok(!isAccountChange('NemoKing', 'nemoking'))
  assert.ok(isAccountChange('a', 'b'))
})

test('presets match the documented values', () => {
  assert.deepEqual(presetValues('compact'), { cardWidth: 120, gap: 8, pageSize: 72 })
  assert.equal(presetValues('custom'), null)
})
