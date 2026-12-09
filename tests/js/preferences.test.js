import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cardFlags } from '../../desktop/src/lib/cards.js'
import { statLimits, visibleStatCards } from '../../desktop/src/lib/stats.js'
import { STATS_CARD_IDS } from '../../desktop/src/lib/options.js'

test('card flags default to on and respect explicit false', () => {
  assert.deepEqual(cardFlags({}), {
    title: true,
    rating: true,
    favorite: true,
    status: true,
    community: true,
  })
  const flags = cardFlags({ cards: { title: false, rating: 'no', community: false } })
  assert.equal(flags.title, false)
  assert.equal(flags.rating, true)
  assert.equal(flags.community, false)
})

test('stat cards default to all visible and drop hidden ids', () => {
  assert.deepEqual(visibleStatCards({}), STATS_CARD_IDS)
  assert.deepEqual(
    visibleStatCards({ stats: { hidden: ['top', 'nope'] } }),
    STATS_CARD_IDS.filter((id) => id !== 'top'),
  )
  assert.deepEqual(visibleStatCards({ stats: { hidden: STATS_CARD_IDS } }), [])
})

test('stat limits default and clamp to the documented ranges', () => {
  assert.deepEqual(statLimits({}), { top: 6, genres: 12, years: 12, series: 12 })
  assert.deepEqual(
    statLimits({ stats: { topCount: 99, genreCount: 0, yearCount: 24, seriesCount: 5 } }),
    { top: 10, genres: 1, years: 24, series: 5 },
  )
})
