import { test } from 'node:test'
import assert from 'node:assert/strict'
import { reasonLabel } from '../../desktop/src/lib/suggest.js'
import { makeT } from '../../desktop/src/lib/ui.js'

const catalog = {
  'play.reason_wishlist': 'On your wishlist',
  'play.reason_series_played': 'More from {title}',
}

test('suggestion reasons become localized sentences', () => {
  const t = makeT((key) => catalog[key])
  assert.equal(reasonLabel({ code: 'wishlist', params: {} }, t), 'On your wishlist')
  assert.equal(
    reasonLabel({ code: 'series_played', params: { title: 'Hades' } }, t),
    'More from Hades',
  )
})

test('an unknown or missing reason renders nothing', () => {
  const t = makeT((key) => catalog[key])
  assert.equal(reasonLabel({ code: 'mystery', params: {} }, t), '')
  assert.equal(reasonLabel(null, t), '')
  assert.equal(reasonLabel('wishlist', t), 'On your wishlist')
})
