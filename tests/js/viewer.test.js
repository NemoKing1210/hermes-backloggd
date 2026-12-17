import { test } from 'node:test'
import assert from 'node:assert/strict'
import { keyToAction, clampZoom, nextIndex } from '../../desktop/src/lib/viewer.js'

test('keys map to viewer actions', () => {
  assert.equal(keyToAction('ArrowRight'), 'next')
  assert.equal(keyToAction('ArrowLeft'), 'prev')
  assert.equal(keyToAction('Escape'), 'close')
  assert.equal(keyToAction('0'), 'reset')
  assert.equal(keyToAction('+'), 'zoom_in')
  assert.equal(keyToAction('='), 'zoom_in')
  assert.equal(keyToAction('-'), 'zoom_out')
  assert.equal(keyToAction('x'), null)
})

test('zoom clamps to 1..4', () => {
  assert.equal(clampZoom(0.5), 1)
  assert.equal(clampZoom(2.5), 2.5)
  assert.equal(clampZoom(9), 4)
})

test('index wraps', () => {
  assert.equal(nextIndex(0, 3, -1), 2)
  assert.equal(nextIndex(2, 3, 1), 0)
  assert.equal(nextIndex(5, 0, 1), 0)
})
