import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../../desktop/src/${path}`, import.meta.url), 'utf8')

test('the series table labels its numeric columns', () => {
  const source = read('pages/StatsPage.js')
  assert.match(source, /hg-table__head/)
  for (const key of [
    'stats.series_count',
    'stats.series_completed',
    'stats.series_avg',
    'stats.series_best',
  ]) {
    assert.ok(source.includes(key), `StatsPage must render ${key}`)
  }
})

test('steam screenshots are keyboard reachable', () => {
  const source = read('components/blocks/SteamBlock.js')
  assert.match(source, /className: 'hg-shot-button'/)
  assert.match(source, /type: 'button'/)
  assert.match(source, /aria-label/)
})

test('hltb renders stat cells instead of bars', () => {
  const source = read('components/blocks/HltbBlock.js')
  assert.match(source, /hg-metric/)
  assert.doesNotMatch(source, /hg-duration/)
})

test('viewer thumbnails show a focus ring', () => {
  assert.match(read('styles.css'), /\.hg-viewer__thumb:focus-visible/)
})

test('recent titles are buttons like dropped ones', () => {
  const source = read('pages/StatsPage.js')
  const start = source.indexOf("'stats.recent'")
  const recent = source.slice(start, source.indexOf("'stats.dropped_title'"))
  assert.ok(recent.includes("className: 'hg-pill'"))
})

test('the account badge collapses with the header band, not the viewport', () => {
  const css = read('styles.css')
  assert.match(css, /container-type: inline-size/)
  assert.match(css, /@container \(max-width: 520px\)/)
  assert.doesNotMatch(css, /@media \(max-width: 900px\) \{\s*\.hg-page-header__account/)
})

test('render failures are contained at page and block level', () => {
  const boundary = read('components/ErrorBoundary.js')
  assert.match(boundary, /getDerivedStateFromError/)
  assert.match(boundary, /ErrorState/)
  assert.match(read('pages/App.js'), /ErrorBoundary/)
  assert.match(read('pages/GamePage.js'), /ErrorBoundary/)
})
