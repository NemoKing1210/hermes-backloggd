import { test } from 'node:test'
import assert from 'node:assert/strict'
import { focusId, restoreFocus } from '../../desktop/src/lib/focus.js'

function scheduleQueue() {
  const queue = []
  const schedule = (fn) => queue.push(fn)
  const flush = () => {
    while (queue.length) queue.shift()()
  }
  return { schedule, flush }
}

test('focusId reads the attribute and ignores everything else', () => {
  assert.equal(focusId({ getAttribute: () => 'hollow-knight' }), 'hollow-knight')
  assert.equal(focusId({ getAttribute: () => null }), '')
  assert.equal(focusId(null), '')
})

test('focus returns to the card once the library has rendered it', () => {
  const { schedule, flush } = scheduleQueue()
  let focused = null
  const doc = {
    querySelector: (selector) =>
      selector === '[data-focus-id="hollow-knight"]' ? { focus: () => (focused = 'card') } : null,
  }
  restoreFocus(doc, 'hollow-knight', { schedule })
  flush()
  assert.equal(focused, 'card')
})

test('focus waits for an element that appears later', () => {
  const { schedule, flush } = scheduleQueue()
  let focused = false
  let lookups = 0
  const doc = {
    querySelector: () => {
      lookups += 1
      return lookups >= 3 ? { focus: () => (focused = true) } : null
    },
  }
  restoreFocus(doc, 'celeste', { schedule, now: () => lookups })
  flush()
  assert.equal(focused, true)
  assert.equal(lookups, 3)
})

test('focus gives up on a deadline, not a frame count', () => {
  const { schedule, flush } = scheduleQueue()
  let clock = 0
  let lookups = 0
  const doc = {
    querySelector: () => {
      lookups += 1
      return null
    },
  }
  restoreFocus(doc, 'celeste', { schedule, timeout: 50, now: () => (clock += 20) })
  flush()
  assert.ok(lookups <= 4, `looked ${lookups} times after the deadline`)
})

test('a cancelled restore stops looking', () => {
  const { schedule, flush } = scheduleQueue()
  let lookups = 0
  const doc = {
    querySelector: () => {
      lookups += 1
      return null
    },
  }
  const cancel = restoreFocus(doc, 'celeste', { schedule, timeout: 1000 })
  cancel()
  flush()
  assert.equal(lookups, 0)
})

test('an unsafe id is never put into a selector', () => {
  let queried = false
  const doc = { querySelector: () => ((queried = true), null) }
  restoreFocus(doc, 'a"] , body', { schedule: () => {} })
  assert.equal(queried, false)
})
