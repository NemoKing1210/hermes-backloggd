import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync, mkdtempSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'
import * as esbuild from 'esbuild'

const ROOT = fileURLToPath(new URL('../..', import.meta.url))
const SDK_INDEX = join(
  ROOT,
  'node_modules',
  '@nemoking',
  'hermes-plugin-preview',
  'src',
  'browser',
  'sdk',
  'index.js',
)

async function loadSkeletons() {
  const dir = mkdtempSync(join(ROOT, 'tests', '.skel-'))
  const outfile = join(dir, 'skeletons.mjs')
  try {
    await esbuild.build({
      entryPoints: [join(ROOT, 'desktop', 'src', 'components', 'skeletons.js')],
      bundle: true,
      format: 'esm',
      platform: 'node',
      outfile,
      external: ['react', 'react/jsx-runtime', 'react-dom'],
      nodePaths: [join(ROOT, 'node_modules')],
      plugins: [
        {
          name: 'sdk-mock',
          setup(build) {
            build.onResolve({ filter: /^@hermes\/plugin-sdk$/ }, () => ({
              path: SDK_INDEX,
            }))
          },
        },
      ],
    })
    return await import(pathToFileURL(outfile).href)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

const {
  ImportPreviewSkeleton,
  LibrarySkeleton,
  PageSkeleton,
  PlayDialogSkeleton,
  SettingsSkeleton,
  StatsSkeleton,
} = await loadSkeletons()

const t = (key) => (key === 'app.loading' ? 'Loading…' : key)

function count(markup, pattern) {
  return (markup.match(pattern) || []).length
}

test('PageSkeleton mirrors the page header, tabs, filters, toolbar and card grid', () => {
  const markup = renderToStaticMarkup(createElement(PageSkeleton, { t }))
  assert.match(markup, /role="status"/)
  assert.match(markup, /aria-busy="true"/)
  assert.match(markup, /aria-label="Loading…"/)
  assert.match(markup, /hg-skeleton-page/)
  assert.match(markup, /hg-skeleton-header/)
  assert.equal(count(markup, /hg-skel-tab(?=[\s"])/g), 2)
  assert.match(markup, /hg-skeleton-toolbar/)
  assert.match(markup, /hg-skeleton-rail/)
  assert.ok(count(markup, /hg-skel-card(?=[\s"])/g) >= 8)
  assert.ok(count(markup, /pv-skeleton/g) >= 30)
})

test('LibrarySkeleton renders grid cards and list rows with busy status', () => {
  const grid = renderToStaticMarkup(createElement(LibrarySkeleton, { t, count: 4 }))
  assert.match(grid, /role="status"/)
  assert.match(grid, /hg-skeleton-library-grid/)
  assert.equal(count(grid, /hg-skel-card(?=[\s"])/g), 4)
  assert.match(grid, /hg-skel-poster/)
  assert.match(grid, /hg-skel-line/)

  const list = renderToStaticMarkup(createElement(LibrarySkeleton, { t, view: 'list' }))
  assert.match(list, /hg-skeleton-library-list/)
  assert.equal(count(list, /hg-skel-list-row(?=[\s"])/g), 8)
  assert.match(list, /hg-skel-row-cover/)
})

test('StatsSkeleton mirrors tiles, chart cards and the history card', () => {
  const markup = renderToStaticMarkup(createElement(StatsSkeleton, { t }))
  assert.match(markup, /role="status"/)
  assert.match(markup, /hg-skeleton-stats/)
  assert.equal(count(markup, /hg-skel-tile(?=[\s"])/g), 6)
  assert.equal(count(markup, /hg-skel-chart-card(?=[\s"])/g), 4)
  assert.match(markup, /hg-skel-chart/)
  assert.match(markup, /hg-skel-history/)
  assert.ok(count(markup, /pv-skeleton/g) >= 20)
})

test('SettingsSkeleton renders structured setting rows without raw text placeholders', () => {
  const markup = renderToStaticMarkup(createElement(SettingsSkeleton, { t }))
  assert.match(markup, /role="status"/)
  assert.match(markup, /hg-skeleton-settings/)
  assert.equal(count(markup, /hg-skel-setting-row(?=[\s"])/g), 4)
  assert.match(markup, /hg-skel-setting-label/)
  assert.match(markup, /hg-skel-setting-hint/)
  assert.match(markup, /hg-skel-setting-control/)
  assert.ok(count(markup, /pv-skeleton/g) >= 12)
})

test('PlayDialogSkeleton renders choice rows with cover, title, meta and badge', () => {
  const markup = renderToStaticMarkup(createElement(PlayDialogSkeleton, { t }))
  assert.match(markup, /role="status"/)
  assert.match(markup, /hg-skeleton-play/)
  assert.equal(count(markup, /hg-skel-choice(?=[\s"])/g), 3)
  assert.match(markup, /hg-skel-choice-cover/)
  assert.match(markup, /hg-skel-choice-title/)
  assert.match(markup, /hg-skel-choice-meta/)
  assert.match(markup, /hg-skel-badge/)
})

test('ImportPreviewSkeleton renders import rows with check, name and action', () => {
  const markup = renderToStaticMarkup(createElement(ImportPreviewSkeleton, { t }))
  assert.match(markup, /role="status"/)
  assert.match(markup, /hg-skeleton-import/)
  assert.equal(count(markup, /hg-skel-import-row(?=[\s"])/g), 3)
  assert.match(markup, /hg-skel-import-check/)
  assert.match(markup, /hg-skel-import-name/)
  assert.match(markup, /hg-skel-import-action/)
})

test('pages and dialogs use the shared skeleton components', () => {
  const read = (path) => readFileSync(new URL(`../../desktop/src/${path}`, import.meta.url), 'utf8')
  assert.match(read('pages/App.js'), /PageSkeleton/)
  assert.match(read('pages/SettingsPage.js'), /SettingsSkeleton/)
  assert.match(read('pages/LibraryPage.js'), /LibrarySkeleton/)
  assert.match(read('pages/StatsPage.js'), /StatsSkeleton/)
  assert.match(read('components/PlayDialog.js'), /PlayDialogSkeleton/)
  assert.match(read('pages/settings/DataSection.js'), /ImportPreviewSkeleton/)
})

test('skeleton header does not inherit page-filling flex from hg-page-header', () => {
  const css = readFileSync(new URL('../../desktop/src/styles.css', import.meta.url), 'utf8')
  assert.match(css, /\.hg-skeleton-header\s*\{[^}]*flex:\s*0\s+0\s+auto/s)
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.hg-skel/)
})
