import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'

const SRC = new URL('../../desktop/src/', import.meta.url)

function sources(dir = SRC) {
  const files = []
  for (const name of readdirSync(dir)) {
    const url = new URL(name, dir)
    if (statSync(url).isDirectory()) files.push(...sources(new URL(`${name}/`, dir)))
    else if (name.endsWith('.js')) files.push(url)
  }
  return files
}

function read(path) {
  return readFileSync(new URL(`../../desktop/src/${path}`, import.meta.url), 'utf8')
}

test('every image declares an alt attribute', () => {
  for (const url of sources()) {
    const source = readFileSync(url, 'utf8')
    let index = 0
    while ((index = source.indexOf("jsx('img'", index)) !== -1) {
      const snippet = source.slice(index, index + 260)
      assert.match(snippet, /\balt\b/, url.pathname)
      index += 8
    }
  }
})

test('custom interactive styles expose visible keyboard focus', () => {
  const css = read('styles.css')
  for (const selector of [
    '.hg-card',
    '.hg-list-row',
    '.hg-rail-row',
    '.hg-pill',
    '.hg-shot-button',
    '.hg-choice',
    '.hg-similar__card',
    '.hg-series-row',
    '.hg-top__item',
    '.hg-viewer__thumb',
  ]) {
    const pattern = new RegExp(`${selector.replaceAll('.', '[.]')}:focus-visible`)
    assert.match(css, pattern, selector)
  }
})

test('icon-only controls keep accessible names', () => {
  for (const path of [
    'index.js',
    'components/Toolbar.js',
    'components/ScreenshotViewer.js',
    'components/blocks/ScreenshotsBlock.js',
    'pages/App.js',
    'pages/GamePage.js',
    'pages/Onboarding.js',
    'pages/settings/OrderList.js',
  ]) {
    const source = read(path)
    assert.match(source, /aria-label/, path)
  }
  const app = read('pages/App.js')
  for (const key of ['app.what_to_play', 'app.more']) {
    assert.match(app, new RegExp(`'aria-label':\\s*t\\('${key}'\\)`), key)
  }
  const viewer = read('components/ScreenshotViewer.js')
  for (const key of [
    'viewer.open_original',
    'viewer.reset',
    'viewer.close',
    'viewer.prev',
    'viewer.next',
    'viewer.go_to',
  ]) {
    assert.match(viewer, new RegExp(`'aria-label':\\s*t\\('${key}'`), key)
  }
  const game = read('pages/GamePage.js')
  for (const key of ['game.back', 'game.open', 'game.copy']) {
    assert.match(game, new RegExp(`'aria-label':\\s*t\\('${key}'\\)`), key)
  }
  assert.match(read('components/Cover.js'), /alt,/)
})

test('live status and error regions are announced', () => {
  const settings = read('pages/SettingsPage.js')
  assert.match(settings, /role:\s*'status'/)
  assert.match(settings, /'aria-live':\s*'polite'/)
  const onboarding = read('pages/Onboarding.js')
  assert.match(onboarding, /role:\s*'alert'/)
  assert.match(onboarding, /role:\s*'status'[\s\S]*?'aria-live':\s*'polite'/)
  assert.match(read('components/ErrorBoundary.js'), /ErrorState/)
})
