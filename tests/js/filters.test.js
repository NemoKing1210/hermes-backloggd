import { test } from 'node:test'
import assert from 'node:assert/strict'
import { filterChips, pageLabel, sortOptions } from '../../desktop/src/lib/filters.js'

const t = (k) => k.split('.').pop()

test('chips reflect active filters only', () => {
  const chips = filterChips({ section: 'backlog', rating: 9, favorites: true, q: 'hades' }, t)
  assert.deepEqual(
    chips.map((c) => c.key),
    ['section', 'rating', 'favorites', 'q'],
  )
  assert.deepEqual(filterChips({ section: 'all', rating: null, favorites: false, q: '' }, t), [])
})

test('page label', () => {
  assert.deepEqual(pageLabel(0, 48, 120), { from: 1, to: 48, total: 120 })
  assert.deepEqual(pageLabel(96, 48, 100), { from: 97, to: 100, total: 100 })
  assert.deepEqual(pageLabel(0, 48, 0), { from: 0, to: 0, total: 0 })
})

test('page labels survive a missing page size', () => {
  assert.deepEqual(pageLabel(0, undefined, 10), { from: 1, to: 10, total: 10 })
  assert.deepEqual(pageLabel(Number.NaN, 0, 10), { from: 1, to: 10, total: 10 })
})

test('sort options match the backend modes', () => {
  assert.deepEqual(
    sortOptions().map((o) => o.value),
    [
      'played',
      'played_asc',
      'rating',
      'rating_asc',
      'unrated',
      'title',
      'title_desc',
      'status',
      'favorites',
      'series',
      'shuffle',
    ],
  )
})
