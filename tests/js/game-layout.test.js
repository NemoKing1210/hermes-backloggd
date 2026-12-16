import { test } from 'node:test'
import assert from 'node:assert/strict'
import { gameSections, heroSummary } from '../../desktop/src/lib/gameLayout.js'

test('gameSections orders visible blocks into wide and narrow panels', () => {
  const all = ['backloggd', 'screenshots', 'metacritic', 'hltb', 'steam', 'similar', 'series']
  assert.deepEqual(gameSections(all), [
    { id: 'screenshots', span: 'wide' },
    { id: 'hltb', span: 'narrow' },
    { id: 'steam', span: 'wide' },
    { id: 'backloggd', span: 'narrow' },
    { id: 'similar', span: 'wide' },
    { id: 'series', span: 'narrow' },
  ])
})

test('screenshots need both the steam and screenshots toggles', () => {
  const base = ['hltb', 'backloggd', 'similar', 'series']
  assert.deepEqual(
    gameSections([...base, 'screenshots']).map((item) => item.id),
    base,
  )
  assert.deepEqual(
    gameSections([...base, 'screenshots', 'steam']).map((item) => item.id),
    ['screenshots', 'hltb', 'steam', 'backloggd', 'similar', 'series'],
  )
  assert.deepEqual(gameSections(['backloggd']), [{ id: 'backloggd', span: 'narrow' }])
  assert.deepEqual(gameSections([]), [])
})

test('screenshots drop out when steam returned none', () => {
  const blocks = ['screenshots', 'steam', 'hltb']
  assert.deepEqual(
    gameSections(blocks, { hasScreenshots: false }).map((item) => item.id),
    ['hltb', 'steam'],
  )
  assert.deepEqual(
    gameSections(blocks, { hasScreenshots: true }).map((item) => item.id),
    ['screenshots', 'hltb', 'steam'],
  )
})

test('heroSummary lists only facts that exist', () => {
  const t = (key, params = {}) =>
    `${key}${Object.keys(params).length ? JSON.stringify(params) : ''}`
  assert.deepEqual(
    heroSummary({
      meta: { community_rating: 8.9, rating_count: 100, year: 2020 },
      hltb: { main: 21 },
      t,
    }),
    [
      { id: 'community', text: 'game.community{"value":8.9,"count":100}' },
      { id: 'year', text: 'game.year{"year":2020}' },
      { id: 'playtime', text: 'hltb.main · hltb.hours{"hours":21}' },
    ],
  )
  assert.deepEqual(heroSummary({ meta: undefined, hltb: undefined, t }), [])
  assert.deepEqual(heroSummary({ meta: { rating_count: 5 }, hltb: { main: 0 }, t }), [])
})

test('personal overlay panel sits between backloggd and similar', () => {
  assert.deepEqual(
    gameSections(['personal', 'backloggd', 'similar']).map((item) => item.id),
    ['backloggd', 'personal', 'similar'],
  )
})
