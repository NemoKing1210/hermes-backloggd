import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  blockDetails,
  confidenceLabel,
  distributionBars,
  priceParts,
  queryBlocks,
  signalChips,
  similarGroups,
  visibleBlocks,
} from '../../desktop/src/lib/blocks.js'
import { hltbCells } from '../../desktop/src/lib/hltb.js'
import { BLOCK_DETAIL_KEYS } from '../../desktop/src/lib/options.js'

test('blocks respect config toggles', () => {
  const on = {
    blocks: {
      backloggd: true,
      hltb: true,
      steam: true,
      screenshots: true,
      metacritic: true,
      similar: true,
      series: true,
    },
  }
  assert.equal(visibleBlocks(on).length, 8)
  const off = { blocks: { ...on.blocks, steam: false, hltb: false } }
  assert.deepEqual(visibleBlocks(off), [
    'backloggd',
    'screenshots',
    'metacritic',
    'similar',
    'series',
    'personal',
  ])
})

test('block details default on and respect explicit false', () => {
  const details = blockDetails({ blocks: { details: { steamTags: false } } })
  assert.equal(details.steamTags, false)
  assert.equal(details.steamReviews, true)
  assert.deepEqual(Object.keys(details).sort(), [...BLOCK_DETAIL_KEYS].sort())
  assert.deepEqual(
    blockDetails({}),
    Object.fromEntries(BLOCK_DETAIL_KEYS.map((key) => [key, true])),
  )
})

test('similar groups keep order', () => {
  const g = similarGroups([{ played: false }, { played: true }, { played: false }])
  assert.deepEqual(g.fresh.length, 2)
  assert.deepEqual(g.played.length, 1)
})

test('confidence thresholds', () => {
  assert.equal(confidenceLabel(0.9), 'high')
  assert.equal(confidenceLabel(0.6), 'medium')
  assert.equal(confidenceLabel(0.2), 'low')
})

test('signal chips read the backend object shape', () => {
  const t = (key) => key.split('.').pop()
  assert.deepEqual(signalChips({ series: true, title: 0.8, tags: 0.5, genres: 0 }, t), [
    'signal_series',
    'signal_title 80%',
    'signal_tags 50%',
  ])
  assert.deepEqual(signalChips(undefined, t), [])
  assert.deepEqual(signalChips([], t), [])
})

test('the backloggd block drives the meta query, not the metacritic toggle', () => {
  assert.deepEqual(queryBlocks(['backloggd', 'hltb', 'steam', 'similar']), {
    meta: true,
    hltb: true,
    steam: true,
    similar: true,
  })
  assert.equal(queryBlocks(['metacritic']).meta, false)
  assert.equal(queryBlocks([]).hltb, false)
})

test('distribution bars understand the backend stars/count shape', () => {
  const bars = distributionBars({
    rating_count: 10,
    distribution: [
      { stars: 10, count: 4 },
      { stars: 9, count: 6 },
    ],
  })
  assert.deepEqual(bars, [
    { label: 10, count: 4, share: 40 },
    { label: 9, count: 6, share: 60 },
  ])
  assert.deepEqual(distributionBars({ distribution: [{ stars: 8, count: 2, share: 25 }] }), [
    { label: 8, count: 2, share: 25 },
  ])
  assert.deepEqual(distributionBars({}), [])
})

test('price parts', () => {
  assert.deepEqual(priceParts({ price: 9.99, currency: 'EUR', fx: null }), {
    native: '€9.99',
    converted: null,
  })
  assert.deepEqual(
    priceParts({
      price: 9.99,
      currency: 'EUR',
      fx: { currency: 'RUB', amount: 899.1, rate: 90, date: 'd', source: 's' },
    }),
    { native: '€9.99', converted: '₽899.10' },
  )
})

test('hltb cells keep only the playtime values that exist', () => {
  assert.deepEqual(hltbCells(null), [])
  assert.deepEqual(
    hltbCells({ main: 8, main_extra: 12, completionist: null }).map((cell) => [
      cell.key,
      cell.hours,
    ]),
    [
      ['main', 8],
      ['main_extra', 12],
    ],
  )
  assert.deepEqual(hltbCells({ main: 0, main_extra: 0 }), [])
  assert.deepEqual(
    hltbCells({ main: null, main_extra: 12 }).map((cell) => cell.key),
    ['main_extra'],
  )
})
