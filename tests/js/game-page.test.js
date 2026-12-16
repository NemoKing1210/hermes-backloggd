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
