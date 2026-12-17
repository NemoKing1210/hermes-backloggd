import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { BarChart } from '../../desktop/src/components/charts/BarChart.js'
import { ColumnChart } from '../../desktop/src/components/charts/ColumnChart.js'
import { Histogram } from '../../desktop/src/components/charts/Histogram.js'
import { StatTile } from '../../desktop/src/components/charts/StatTile.js'
import { shortDate } from '../../desktop/src/lib/time.js'

const read = (path) => readFileSync(new URL(`../../desktop/src/${path}`, import.meta.url), 'utf8')

test('column charts render labeled columns with optional direct values', () => {
  const markup = renderToStaticMarkup(
    createElement(ColumnChart, {
      label: 'Release years',
      showValues: true,
      items: [
        { key: '2025', label: '2025', value: 2 },
        { key: '2024', label: '2024', value: 0 },
      ],
    }),
  )
  assert.match(markup, /hg-columns--values/)
  assert.match(markup, /aria-label="Release years: 2025: 2, 2024: 0"/)
  assert.match(markup, /hg-columns__value--static/)
  assert.match(markup, /2025: 2/)

  const histogram = renderToStaticMarkup(
    createElement(Histogram, {
      label: 'Ratings',
      items: [
        { rating: 10, count: 3 },
        { rating: 'unrated', count: 1 },
      ],
    }),
  )
  assert.match(histogram, /hg-columns__tick">—</)
  assert.match(histogram, /aria-label="Ratings: 10: 3, —: 1"/)
})

test('bar charts support shares and multi-column grids', () => {
  const markup = renderToStaticMarkup(
    createElement(BarChart, {
      columns: 2,
      showShare: true,
      items: [
        { key: 'action', label: 'Action', value: 3 },
        { key: 'rpg', label: 'RPG', value: 1 },
      ],
    }),
  )
  assert.match(markup, /hg-chart--grid/)
  assert.match(markup, /--hg-cols:2/)
  assert.match(markup, /--hg-rows:1/)
  assert.match(markup, /75%/)
  assert.match(markup, /Action: 3 \(75%\)/)
})

test('the lead stat tile is distinguished and keeps its hint', () => {
  const tile = renderToStaticMarkup(
    createElement(StatTile, {
      lead: true,
      label: 'Games',
      value: 32,
      hint: '7 unrated',
    }),
  )
  assert.match(tile, /hg-tile hg-tile--lead/)
  assert.match(tile, /7 unrated/)
})

test('short dates format in the requested locale with a raw fallback', () => {
  assert.equal(shortDate('', 'en'), '')
  assert.equal(shortDate('2026-12-17T12:00:00Z', 'en').includes('2026'), true)
  assert.equal(shortDate('not-a-date', 'en'), 'not-a-date')
})

test('the statistics page is wired to the redesigned overview and charts', () => {
  const page = read('pages/StatsPage.js')
  for (const token of [
    'hg-stats-page',
    'hg-stats__overview',
    'statusMix',
    'stats.unrated_count',
    'ColumnChart',
    'showValues: true',
    'columns: 2',
    'hg-top__rank',
    'hg-budget__bar',
    'sparklinePoints',
  ]) {
    assert.ok(page.includes(token), `StatsPage must include ${token}`)
  }
  const css = read('styles.css')
  for (const selector of [
    '.hg-stats-page {',
    '.hg-mix__bar {',
    '.hg-chart--grid {',
    '.hg-columns__bar-area {',
    '.hg-top__rank {',
    '.hg-history__snaps {',
  ]) {
    assert.ok(css.includes(selector), `styles.css must include ${selector}`)
  }
})
