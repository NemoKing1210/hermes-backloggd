import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../../desktop/src/${path}`, import.meta.url), 'utf8')

test('the library rail renders the collection card, dots and rating grid', () => {
  const sidebar = read('components/FilterSidebar.js')
  for (const token of [
    'hg-rail-card',
    'hg-rail-progress',
    'hg-rating-grid',
    'orderedSections',
    'showSectionCounts',
    'library.collection',
    'library.in_collection',
    'library.sections',
    'hg-rail-dot',
    'sections.favorites',
  ]) {
    assert.ok(sidebar.includes(token), `FilterSidebar must include ${token}`)
  }
})

test('the library header carries title, subtitle, search and view toggle', () => {
  const toolbar = read('components/Toolbar.js')
  for (const token of [
    'hg-library-head',
    'hg-library-head__title',
    'hg-library-head__subtitle',
    'hg-library-head__search',
    'hg-library-head__chips',
    'hg-viewtoggle',
    'inputRef: searchRef',
    "t('library.view_grid')",
    "t('library.view_list')",
  ]) {
    assert.ok(toolbar.includes(token), `Toolbar must include ${token}`)
  }
})

test('the library page renders the now-playing and favorites spotlight', () => {
  const page = read('pages/LibraryPage.js')
  for (const token of [
    'collectionSummary',
    'spotlightVisible',
    'hg-spotlight',
    'hg-now',
    'hg-favs',
    'library.now_playing',
    'library.open_game',
    'library.favorites_count',
    'library.synced_short',
    'ageText',
    'Cover',
  ]) {
    assert.ok(page.includes(token), `LibraryPage must include ${token}`)
  }
})

test('cards carry the status dot and compact community rating', () => {
  for (const path of ['components/GameCard.js', 'components/GameRow.js']) {
    const source = read(path)
    assert.ok(source.includes('hg-status-dot'), `${path} must render the status dot`)
    assert.ok(source.includes('hg-card__community'), `${path} must render the community rating`)
  }
})

test('library redesign styles are token-based and keep focus rings', () => {
  const css = read('styles.css')
  for (const selector of [
    '.hg-library-head {',
    '.hg-library-head__title {',
    '.hg-viewtoggle {',
    '.hg-rail-card {',
    '.hg-rating-grid {',
    '.hg-spotlight {',
    '.hg-now {',
    '.hg-favs {',
    '.hg-rail-row:focus-visible',
    '.hg-viewtoggle__btn:focus-visible',
    '.hg-status-dot--playing',
  ]) {
    assert.ok(css.includes(selector), `styles.css must include ${selector}`)
  }
})
