import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { appendFileSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('../../', import.meta.url))
const BUNDLE = join(ROOT, 'desktop', 'plugin.js')

test('build produces a bundle with only allowed imports', () => {
  execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: ROOT })
  const src = readFileSync(BUNDLE, 'utf8')
  const imports = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1])
  for (const spec of imports) {
    assert.ok(['@hermes/plugin-sdk', 'react', 'react/jsx-runtime'].includes(spec), spec)
  }
  assert.match(src, /id:\s*["']hermes-backloggd["']/)
  assert.doesNotMatch(src, /\bimport\.meta\b/)
})

test('bundle carries and injects the plugin stylesheet', () => {
  execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: ROOT })
  const src = readFileSync(BUNDLE, 'utf8')
  assert.match(src, /hermes-backloggd-styles/)
  assert.match(src, /\.hg-page\s*\{/)
  assert.match(src, /injectStyles/)
})

test('bundle embeds the plugin icon', () => {
  execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: ROOT })
  const icon = readFileSync(join(ROOT, 'desktop', 'assets', 'plugin-icon.png'))
  const src = readFileSync(BUNDLE, 'utf8')
  assert.ok(src.includes(`data:image/png;base64,${icon.toString('base64')}`))
})

test('check mode fails when the checked-in bundle is stale', () => {
  try {
    execFileSync(process.execPath, ['scripts/build.mjs', '--check'], { cwd: ROOT })
    appendFileSync(BUNDLE, '\n// drift\n')
    assert.throws(() =>
      execFileSync(process.execPath, ['scripts/build.mjs', '--check'], { cwd: ROOT }),
    )
  } finally {
    execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: ROOT })
  }
})
