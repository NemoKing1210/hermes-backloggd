import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  donutSegments,
  barScale,
  formatHours,
  sharePercent,
  sparklinePoints,
} from '../../desktop/src/lib/charts.js'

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

test('share percentage rounds and tolerates empty totals', () => {
  assert.equal(sharePercent(1, 3), 33)
  assert.equal(sharePercent(3, 4), 75)
  assert.equal(sharePercent(0, 0), 0)
  assert.equal(sharePercent('bad', 10), 0)
})

test('sparkline points map values into a padded box', () => {
  const spark = sparklinePoints([10, 20, 15])
  assert.deepEqual(spark.points, [
    [3, 29],
    [60, 3],
    [117, 16],
  ])
  assert.equal(spark.line, '3,29 60,3 117,16')
  assert.equal(spark.area, '3,29 3,29 60,3 117,16 117,29')
  assert.deepEqual(spark.last, [117, 16])
  assert.equal(sparklinePoints([]), null)
  assert.equal(sparklinePoints([4]), null)
  assert.deepEqual(sparklinePoints([5, 5]).points, [
    [3, 29],
    [117, 29],
  ])
})
