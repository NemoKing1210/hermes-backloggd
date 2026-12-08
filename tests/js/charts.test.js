import { test } from 'node:test'
import assert from 'node:assert/strict'
import { donutSegments, barScale, formatHours } from '../../desktop/src/lib/charts.js'

test('donut percentages and offsets', () => {
  const s = donutSegments([
    { id: 'a', count: 3 },
    { id: 'b', count: 1 },
  ])
  assert.deepEqual(
    s.map((x) => x.pct),
    [75, 25],
  )
  assert.deepEqual(
    s.map((x) => x.offset),
    [0, 75],
  )
})

test('zero data is safe', () => {
  assert.deepEqual(donutSegments([]), [])
  assert.deepEqual(barScale([]), { max: 1, bars: [] })
})

test('hours formatting', () => {
  assert.equal(formatHours(21, 'en'), '21 h')
  assert.equal(formatHours(null, 'en'), '—')
})
