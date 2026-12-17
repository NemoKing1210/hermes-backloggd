import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../../desktop/src/${path}`, import.meta.url), 'utf8')

test('preview config declares the plugin identity and icon', () => {
  const config = JSON.parse(
    readFileSync(new URL('../../preview/config.json', import.meta.url), 'utf8'),
  )

  assert.equal(config.title, 'Hermes Backloggd')
  assert.equal(config.subtitle, 'Preview sandbox')
  assert.equal(config.apiBase, '/api/plugins/hermes-backloggd')
  assert.equal(config.storageKey, 'hermes-backloggd-preview')
  assert.equal(config.icon, './plugin-icon.png')
  assert.equal(config.iconFile, 'docs/assets/plugin-icon.png')
  assert.ok(statSync(new URL('../../docs/assets/plugin-icon.png', import.meta.url)).size > 0)
})

test('the page header shows the plugin icon before its title', () => {
  const app = read('pages/App.js')
  assert.match(app, /import pluginIcon from '\.\.\/\.\.\/assets\/plugin-icon\.png'/)
  assert.match(app, /jsx\('img',\s*\{[^}]*className: 'hg-page-header__icon'[^}]*src: pluginIcon/)
  assert.ok(
    app.indexOf("className: 'hg-page-header__icon'") <
      app.indexOf("className: 'hg-page-header__title'"),
  )
})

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
  const source = read('components/blocks/ScreenshotsBlock.js')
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
  assert.ok(recent.includes("type: 'button'"))
  assert.ok(recent.includes("className: 'hg-pill'"))
  assert.ok(recent.includes('onClick'))
})

test('the account badge collapses with the header band, not the viewport', () => {
  const css = read('styles.css')
  assert.match(css, /\.hg-page-header\s*\{[^}]*container-type: inline-size/)
  assert.match(css, /@container \(max-width: 520px\)\s*\{[^}]*\.hg-page-header__account/)
  assert.doesNotMatch(css, /@media \(max-width: 900px\) \{\s*\.hg-page-header__account/)
})

test('render failures are contained at page and block level', () => {
  const boundary = read('components/ErrorBoundary.js')
  assert.match(boundary, /getDerivedStateFromError/)
  assert.match(boundary, /ErrorState/)
  assert.match(read('pages/App.js'), /ErrorBoundary/)
  assert.match(read('pages/GamePage.js'), /ErrorBoundary/)
})

test('the page header may use the whole band, not a tab-width cap', () => {
  const css = read('styles.css')
  assert.match(css, /\[data-panel-page-header\] > \[data-slot='pane-tab'\][^}]*max-width: none/)
})

test('hltb shows whatever playtime the backend returned', () => {
  const source = read('components/blocks/HltbBlock.js')
  assert.match(source, /cells\.length/)
  assert.doesNotMatch(source, /!data\.main/)
})

test('the page boundary can leave a failed game', () => {
  const source = read('pages/App.js')
  assert.match(source, /openGame\.id \?\? openGame\.slug/)
  assert.match(source, /onBack: openGame \?/)
})

test('every poster goes through the Cover component', () => {
  for (const path of [
    'components/GameCard.js',
    'components/GameRow.js',
    'pages/GamePage.js',
    'pages/StatsPage.js',
    'components/blocks/SimilarBlock.js',
    'components/PlayDialog.js',
  ]) {
    assert.match(read(path), /Cover/, path)
  }
})

test('slash is wired to the search field input', () => {
  const source = read('components/Toolbar.js')
  assert.match(source, /inputRef: searchRef/)
  assert.match(source, /shouldFocusSearch/)
})

test('library cards read their visibility flags', () => {
  assert.match(read('components/GameCard.js'), /cardFlags|flags/)
  assert.match(read('components/GameRow.js'), /cardFlags|flags/)
  assert.match(read('components/GameRow.js'), /aria-label/)
})

test('the grid applies the configured cover shape but list rows do not', () => {
  assert.match(read('pages/LibraryPage.js'), /coverRatio/)
  assert.match(read('components/GameCard.js'), /hg-card__poster--/)
  assert.doesNotMatch(read('components/GameRow.js'), /coverRatio/)
})

test('the sidebar orders and filters sections from config', () => {
  assert.match(read('components/FilterSidebar.js'), /orderedSections/)
  assert.match(read('components/FilterSidebar.js'), /showSectionCounts/)
  assert.match(read('pages/LibraryPage.js'), /orderedSections/)
})

test('a hidden title does not hide the row favorite star', () => {
  const source = read('components/GameRow.js')
  // The star shares the title line, but that line must render for either the
  // title or the favorite; the star must not sit inside a `show.title` ternary.
  assert.doesNotMatch(
    source,
    /show\.title\s*\?\s*jsxs\(\s*'span',\s*\{\s*className:\s*'hg-list-row__title',\s*children:\s*\[[^\]]*star-full/,
  )
  assert.match(source, /showFavorite/)
})

test('the game page passes every block detail flag', () => {
  const page = read('pages/GamePage.js')
  for (const token of [
    'blockDetails',
    'showGenres',
    'showDistribution',
    'showReviews',
    'showTags',
    'showDescription',
    'showPlayed',
    'seriesLimit',
  ]) {
    assert.ok(page.includes(token), `GamePage must pass ${token}`)
  }
  assert.match(page, /prices\?\.showNative/)
})

test('the blocks gate the requested fragments', () => {
  assert.match(read('components/blocks/MetaBlock.js'), /showGenres/)
  assert.match(read('components/blocks/MetaBlock.js'), /showDistribution/)
  assert.match(read('components/blocks/SteamBlock.js'), /showPrice/)
  assert.match(read('components/blocks/SteamBlock.js'), /showReviews/)
  assert.match(read('components/blocks/SteamBlock.js'), /showTags/)
  assert.match(read('components/blocks/SteamBlock.js'), /showDescription/)
  assert.match(read('components/blocks/SimilarBlock.js'), /showPlayed/)
  assert.match(read('components/blocks/SeriesBlock.js'), /limit/)
})

test('statistics cards come from the config', () => {
  const page = read('pages/StatsPage.js')
  assert.match(page, /visibleStatCards/)
  assert.match(page, /statLimits/)
  assert.match(page, /all_hidden/)
  assert.match(page, /config/)
  assert.match(read('pages/App.js'), /StatsPage,\s*\{\s*config:/)
})

test('the statistics settings section covers every card and limit', () => {
  const section = read('pages/settings/StatsSection.js')
  assert.match(section, /STATS_CARD_IDS/)
  assert.match(section, /settings\.stats_tiles/)
  for (const key of [
    'stats_top_count',
    'stats_genre_count',
    'stats_year_count',
    'stats_series_count',
  ]) {
    assert.ok(section.includes(key), `StatsSection must render ${key}`)
  }
  assert.match(read('pages/SettingsPage.js'), /StatsSection/)
})

test('the settings page wires the library section and passes ctx', () => {
  const page = read('pages/SettingsPage.js')
  assert.match(page, /LibrarySection/)
  assert.match(page, /ctx/)
  assert.doesNotMatch(page, /AppearanceSection/)
})

test('the order control is accessible', () => {
  const order = read('pages/settings/OrderList.js')
  assert.match(order, /aria-label/)
  assert.match(order, /settings\.move_up/)
  assert.match(order, /settings\.move_down/)
})

test('library defaults reset the matching local override', () => {
  assert.match(read('pages/settings/LibrarySection.js'), /clearPrefs/)
})

test('page size is changed only from settings, not the pagination bar', () => {
  const pagination = read('components/Pagination.js')
  assert.doesNotMatch(pagination, /Select/)
  assert.doesNotMatch(pagination, /library\.page_size/)
  assert.match(read('pages/settings/LibrarySection.js'), /settings\.page_size/)
})

test('the composer button toggle moves with the game blocks', () => {
  assert.match(read('pages/settings/GamePageSection.js'), /chat_button/)
  assert.doesNotMatch(read('pages/settings/LibrarySection.js'), /chat_button/)
})

test('a settings save updates the config cache optimistically', () => {
  const page = read('pages/SettingsPage.js')
  const start = page.indexOf('const save = useCallback(')
  assert.ok(start >= 0, 'SettingsPage must define a save callback')
  const end = page.indexOf('useEffect(', start)
  const save = page.slice(start, end > start ? end : undefined)
  assert.match(save, /queryClient\.setQueryData\?\.\(\[ID, 'config'\]/)
})

test('the game settings expose the block details and series limit', () => {
  const section = read('pages/settings/GamePageSection.js')
  for (const token of [
    'BLOCK_DETAIL_KEYS',
    'settings.group_block_details',
    'settings.steam_reviews',
    'settings.meta_distribution',
    'settings.series_limit',
  ]) {
    assert.ok(section.includes(token), `GamePageSection must include ${token}`)
  }
})

test('the data settings expose the request delay and page cap', () => {
  const section = read('pages/settings/DataSection.js')
  assert.match(section, /settings\.request_delay/)
  assert.match(section, /settings\.max_pages/)
})

test('rating pill sits on an opaque surface for contrast', () => {
  const css = read('styles.css')
  const rule = css.match(/\.hg-card__rating\s*\{[^}]*\}/)?.[0] ?? ''
  assert.match(rule, /background:\s*var\(--ui-bg-elevated\)/)
  assert.match(rule, /border:\s*1px solid var\(--ui-stroke-secondary\)/)
  assert.doesNotMatch(rule, /color-mix/)
})

test('favorite badge is a larger shadowed star with no disc', () => {
  const css = read('styles.css')
  const rule = css.match(/\.hg-card__fav\s*\{[^}]*\}/)?.[0] ?? ''
  assert.doesNotMatch(rule, /background:/)
  assert.doesNotMatch(rule, /border:/)
  assert.match(rule, /filter:\s*drop-shadow\([\s\S]*light-dark\(/)
  assert.match(css, /\.hg-card__fav\s+\.codicon\s*\{[^}]*font-size:\s*20px/)
})
