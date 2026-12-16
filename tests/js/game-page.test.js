import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../../desktop/src/${path}`, import.meta.url), 'utf8')

test('screenshots block is keyboard reachable and capped at six', () => {
  const source = read('components/blocks/ScreenshotsBlock.js')
  assert.match(source, /hg-shot-button/)
  assert.match(source, /type: 'button'/)
  assert.match(source, /aria-label/)
  assert.match(source, /slice\(0, 6\)/)
  assert.match(source, /host\.openExternal/)
})

test('steam block no longer renders screenshots', () => {
  const source = read('components/blocks/SteamBlock.js')
  assert.doesNotMatch(source, /hg-shot-button|showScreenshots/)
})

test('the game page composes bento sections from gameSections', () => {
  const page = read('pages/GamePage.js')
  assert.match(page, /gameSections/)
  assert.match(page, /heroSummary/)
  assert.match(page, /hg-bento/)
  assert.match(page, /hg-section--/)
  assert.match(page, /ScreenshotsBlock/)
})

test('the hero carries the player own facts', () => {
  const page = read('pages/GamePage.js')
  assert.match(page, /hg-hero__title/)
  assert.match(page, /hg-hero__rating/)
  assert.match(page, /library\.card_rating/)
  assert.match(page, /library\.favorite/)
  assert.match(page, /row\.franchise/)
  assert.match(page, /row\.statuses/)
  assert.match(page, /row\.rating/)
  assert.match(page, /row\.franchise\s*\?/)
  assert.match(page, /row\.rating !== null/)
})

test('the hero summary reads only enabled queries', () => {
  const page = read('pages/GamePage.js')
  assert.match(page, /heroSummary\(\{[\s\S]*meta:\s*meta\.data\?\.\[row\.slug\]/)
  assert.match(page, /hltb:\s*hltb\.data\?\.\[row\.title\]/)
  assert.match(page, /hasScreenshots/)
  assert.match(page, /const sections = gameSections\(/)
})
