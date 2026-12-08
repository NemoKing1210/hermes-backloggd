import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  confidenceLabel,
  priceParts,
  similarGroups,
  visibleBlocks,
} from '../../desktop/src/lib/blocks.js'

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
  assert.equal(visibleBlocks(on).length, 7)
  const off = { blocks: { ...on.blocks, steam: false, hltb: false } }
  assert.deepEqual(visibleBlocks(off), [
    'backloggd',
    'screenshots',
    'metacritic',
    'similar',
    'series',
  ])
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
