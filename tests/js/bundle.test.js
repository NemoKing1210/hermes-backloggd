import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { appendFileSync, copyFileSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('../../', import.meta.url))
const BUNDLE = join(ROOT, 'desktop', 'plugin.js')
const OUT = join(mkdtempSync(join(tmpdir(), 'hermes-backloggd-bundle-')), 'plugin.js')
const buildInto = () => {
  execFileSync(process.execPath, ['scripts/build.mjs', '--out', OUT], { cwd: ROOT })
  return readFileSync(OUT, 'utf8')
}
process.on('exit', () => {
  try {
    rmSync(OUT, { recursive: true, force: true })
  } catch {
    // best-effort temp cleanup
  }
})

test('build produces a bundle with only allowed imports', () => {
  const src = buildInto()
  const imports = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1])
  for (const spec of imports) {
    assert.ok(['@hermes/plugin-sdk', 'react', 'react/jsx-runtime'].includes(spec), spec)
  }
  assert.match(src, /id:\s*["']hermes-backloggd["']/)
  assert.doesNotMatch(src, /\bimport\.meta\b/)
})

test('bundle carries and injects the plugin stylesheet', () => {
  const src = buildInto()
  assert.match(src, /hermes-backloggd-styles/)
  assert.match(src, /\.hg-page\s*\{/)
  assert.match(src, /injectStyles/)
})

test('bundle embeds the plugin icon', () => {
  const src = buildInto()
  const icon = readFileSync(join(ROOT, 'desktop', 'assets', 'plugin-icon.png'))
  assert.ok(src.includes(`data:image/png;base64,${icon.toString('base64')}`))
})

test('check mode fails when the checked-in bundle is stale', () => {
  const copy = `${OUT}.check`
  copyFileSync(BUNDLE, copy)
  try {
    execFileSync(process.execPath, ['scripts/build.mjs', '--check', '--out', copy], { cwd: ROOT })
    appendFileSync(copy, '\n// drift\n')
    assert.throws(() =>
      execFileSync(process.execPath, ['scripts/build.mjs', '--check', '--out', copy], {
        cwd: ROOT,
      }),
    )
  } finally {
    rmSync(copy, { force: true })
  }
})
