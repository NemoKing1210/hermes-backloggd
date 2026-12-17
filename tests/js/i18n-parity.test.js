import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { compareLocales } from '../../scripts/lib/i18n-parity.mjs'

const dir = new URL('../../locales/', import.meta.url)
const catalogs = Object.fromEntries(
  readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => [f.replace('.json', ''), JSON.parse(readFileSync(new URL(f, dir), 'utf8'))]),
)

test('every locale has exactly the English key set and placeholders', () => {
  const diff = compareLocales(catalogs)
  assert.deepEqual(diff.missing, {})
  assert.deepEqual(diff.extra, {})
  assert.deepEqual(diff.placeholderMismatch, [])
})

test('all 14 locales are present', () => {
  assert.equal(Object.keys(catalogs).length, 14)
})

test('Russian chat strings are actually Russian', () => {
  const flat = (o, p = '') =>
    Object.entries(o).flatMap(([k, v]) =>
      typeof v === 'object' ? flat(v, `${p}${k}.`) : [[`${p}${k}`, v]],
    )
  const ru = new Map(flat(catalogs.ru))
  const en = new Map(flat(catalogs.en))
  const brandOnly = new Set(['meta.name', 'nav.games'])
  const identical = [...ru].filter(
    ([k, v]) => en.get(k) === v && /[A-Za-z]{4}/.test(v) && !brandOnly.has(k),
  )
  assert.ok(identical.length <= 6, `too many untranslated: ${identical.map(([k]) => k).join(', ')}`)
})

test('sidebar nav label is the Backloggd brand in every locale', () => {
  for (const [locale, catalog] of Object.entries(catalogs)) {
    assert.equal(catalog.nav.games, 'Backloggd', locale)
  }
})
