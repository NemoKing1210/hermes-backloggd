import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ratingTone } from '../../desktop/src/lib/rating.js'

test('ratings fall into high, mid and low bands', () => {
  assert.equal(ratingTone(9.5), 'hg-rating--high')
  assert.equal(ratingTone(8), 'hg-rating--high')
  assert.equal(ratingTone(7.9), 'hg-rating--mid')
  assert.equal(ratingTone(6), 'hg-rating--mid')
  assert.equal(ratingTone(5.9), 'hg-rating--low')
  assert.equal(ratingTone(5), 'hg-rating--low')
  assert.equal(ratingTone(0), 'hg-rating--low')
})

test('missing or unreadable ratings get no tone', () => {
  assert.equal(ratingTone(null), 'hg-rating--none')
  assert.equal(ratingTone(undefined), 'hg-rating--none')
  assert.equal(ratingTone(''), 'hg-rating--none')
  assert.equal(ratingTone('x'), 'hg-rating--none')
  assert.equal(ratingTone(Number.NaN), 'hg-rating--none')
})
