import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  filterChips,
  orderedSections,
  pageLabel,
  sortOptions,
} from '../../desktop/src/lib/filters.js'
import { defaultFilters } from '../../desktop/src/lib/prefs.js'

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

const ALL_SECTIONS = [
  'all',
  'playing',
  'completed',
  'backlog',
  'wishlist',
  'retired',
  'shelved',
  'abandoned',
  'played_only',
  'favorites',
]

test('section order pins all first and appends unmentioned ids', () => {
  const config = { appearance: { sections: { order: ['backlog', 'playing'] } } }
  assert.deepEqual(orderedSections(config), [
    'all',
    'backlog',
    'playing',
    'completed',
    'wishlist',
    'retired',
    'shelved',
    'abandoned',
    'played_only',
    'favorites',
  ])
  assert.deepEqual(orderedSections({}), ALL_SECTIONS)
})

test('hidden sections disappear but all never does', () => {
  const config = { appearance: { sections: { hidden: ['playing', 'all'] } } }
  const ids = orderedSections(config)
  assert.equal(ids[0], 'all')
  assert.ok(!ids.includes('playing'))
})

test('hide empty removes only explicit zero counts', () => {
  const config = { appearance: { hideEmptySections: true } }
  const counts = new Map([
    ['playing', 0],
    ['backlog', 3],
  ])
  const ids = orderedSections(config, counts)
  assert.ok(!ids.includes('playing'))
  assert.ok(ids.includes('backlog'))
  assert.ok(ids.includes('completed'))
  assert.deepEqual(orderedSections(config, new Map()), ALL_SECTIONS)
})

test('default filters seed the configured section and page size', () => {
  const filters = defaultFilters({
    appearance: {
      defaultSection: 'backlog',
      defaultSort: 'title',
      defaultView: 'list',
      pageSize: 72,
    },
  })
  assert.equal(filters.section, 'backlog')
  assert.equal(filters.sort, 'title')
  assert.equal(filters.view, 'list')
  assert.equal(filters.limit, 72)
  assert.equal(defaultFilters({}).section, 'all')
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
