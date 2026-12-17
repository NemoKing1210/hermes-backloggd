import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  PAGE_SIZES,
  mergeDeep,
  patchFor,
  isAccountChange,
  presetValues,
} from '../../desktop/src/lib/settings.js'
import { SETTINGS_SECTIONS } from '../../desktop/src/lib/options.js'

test('patch shape per section', () => {
  assert.deepEqual(patchFor('appearance', { gap: 4 }), { appearance: { gap: 4 } })
  assert.deepEqual(patchFor('prices', { convert: true }), { prices: { convert: true } })
})

test('account change detection is case-insensitive', () => {
  assert.ok(!isAccountChange('NemoKing', 'nemoking'))
  assert.ok(isAccountChange('a', 'b'))
})

test('presets match the documented values', () => {
  assert.deepEqual(presetValues('compact'), {
    cardWidth: 120,
    gap: 8,
    cardRadius: 6,
    coverRadius: 3,
    pageSize: 72,
  })
  assert.equal(presetValues('custom'), null)
})

test('page sizes include the small and large presets', () => {
  assert.deepEqual(PAGE_SIZES, [12, 24, 36, 48, 72, 96, 120])
})

test('mergeDeep replaces arrays instead of merging their indexes', () => {
  assert.deepEqual(mergeDeep({ order: ['a', 'b'] }, { order: ['c'] }), { order: ['c'] })
  assert.deepEqual(mergeDeep({ order: ['a'] }, { order: [] }), { order: [] })
})

test('settings sections follow the grouped layout', () => {
  assert.deepEqual(SETTINGS_SECTIONS, [
    'account',
    'profile',
    'library',
    'game',
    'stats',
    'prices',
    'notifications',
    'data',
    'about',
  ])
})

test('successive list patches compose instead of colliding', () => {
  const base = { appearance: { sections: { hidden: [], order: [] } } }
  const first = mergeDeep(base, { appearance: { sections: { hidden: ['A'] } } })
  const second = mergeDeep(first, { appearance: { sections: { hidden: ['A', 'B'] } } })
  assert.deepEqual(second.appearance.sections.hidden, ['A', 'B'])
  assert.deepEqual(second.appearance.sections.order, [])
})
