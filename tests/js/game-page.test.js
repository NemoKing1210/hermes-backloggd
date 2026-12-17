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

test('the game layout uses the full pane width', () => {
  const css = read('styles.css')
  const gameRule = css.match(/\.hg-game\s*\{[^}]*\}/)?.[0] ?? ''
  assert.doesNotMatch(gameRule, /max-width/)
  assert.match(css, /\.hg-game-page\s*\{[^}]*container-type: inline-size/)
  assert.match(css, /\.hg-bento\s*\{[^}]*grid-auto-flow: dense/)
  assert.match(css, /\.hg-bento\s*\{[^}]*grid-template-columns: minmax\(0, 1fr\)/)
  assert.match(css, /@container \(min-width: 560px\)\s*\{[^}]*\.hg-bento/s)
  assert.match(css, /@container \(min-width: 900px\)\s*\{[^}]*\.hg-bento/s)
  assert.match(css, /\.hg-section--wide\s*\{[^}]*grid-column: span/)
})

test('the hero shrinks and wraps in a narrow pane', () => {
  const css = read('styles.css')
  assert.match(css, /\.hg-hero\s*\{[^}]*grid-template-columns: auto minmax\(0, 1fr\)/)
  assert.match(css, /\.hg-hero\s*\{[^}]*color-mix\(/)
  assert.match(css, /\.hg-hero__cover\s*\{[^}]*clamp\(/)
  assert.match(css, /\.hg-hero__title\s*\{[^}]*overflow-wrap: anywhere/)
  assert.match(css, /\.hg-hero__facts\s*\{[^}]*flex-wrap: wrap/)
})

test('similar games render as a card grid with covers', () => {
  const source = read('components/blocks/SimilarBlock.js')
  assert.match(source, /hg-similar__grid/)
  assert.match(source, /hg-similar__card/)
  assert.match(source, /Cover/)
  assert.match(source, /type: 'button'/)
  assert.match(source, /showPlayed/)
  assert.match(source, /hg-similar__title/)
  assert.match(source, /hg-similar__meta/)
})

test('series rows show covers and keep the configured limit', () => {
  const source = read('components/blocks/SeriesBlock.js')
  assert.match(source, /Cover/)
  assert.match(source, /limit/)
  assert.match(source, /hg-series-row__cover/)
})

test('steam lays price and reviews side by side and facts in a grid', () => {
  const source = read('components/blocks/SteamBlock.js')
  assert.match(source, /hg-steam__top/)
  assert.match(source, /hg-steam__price/)
  assert.match(source, /hg-steam__reviews/)
  assert.match(source, /hg-steam__facts/)
  assert.match(source, /showReviews/)
  assert.match(source, /showPrice/)
})

test('hltb metrics sit in tiles', () => {
  assert.match(read('components/blocks/HltbBlock.js'), /hg-hltb__grid/)
})

test('backloggd stats use a headline row and a distribution stack', () => {
  const source = read('components/blocks/MetaBlock.js')
  assert.match(source, /hg-meta__head/)
  assert.match(source, /hg-meta__rating/)
  assert.match(source, /hg-meta__distribution/)
})

test('section labels sit tight above their panels', () => {
  const css = read('styles.css')
  assert.match(css, /\.hg-label\s*\{[^}]*margin:\s*0/)
})

test('new cover classes keep a visible fallback box', () => {
  const css = read('styles.css')
  assert.match(css, /\.hg-similar__cover\.hg-cover-fallback/)
  assert.match(css, /\.hg-series-row__cover\.hg-cover-fallback/)
})

test('the screenshots grid uses the wider tracks', () => {
  const css = read('styles.css')
  const shots = css.match(/\.hg-shots\s*\{[^}]*\}/)?.[0] ?? ''
  assert.match(shots, /minmax\(180px, 1fr\)/)
})

test('bento panels stretch to fill their row height', () => {
  const css = read('styles.css')
  const bento = css.match(/\.hg-bento\s*\{[^}]*\}/)?.[0] ?? ''
  assert.doesNotMatch(bento, /align-items:\s*start/)
  assert.match(css, /\.hg-bento\s+\.hg-section\s*\{[^}]*grid-template-rows:\s*auto\s+1fr/)
})

test('similar cards read as elevated options with a larger cover', () => {
  const css = read('styles.css')
  const card = css.match(/\.hg-similar__card\s*\{[^}]*\}/)?.[0] ?? ''
  const hover = css.match(/\.hg-similar__card:hover\s*\{[^}]*\}/)?.[0] ?? ''
  const cover = css.match(/\.hg-similar__cover\s*\{[^}]*\}/)?.[0] ?? ''
  assert.match(card, /background:\s*var\(--ui-bg-secondary\)/)
  assert.match(hover, /box-shadow:\s*var\(--shadow-sm\)/)
  assert.match(cover, /width:\s*76px/)
  assert.match(cover, /height:\s*101px/)
  assert.match(read('components/blocks/SimilarBlock.js'), /hg-similar__score/)
})
