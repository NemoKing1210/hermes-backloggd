import { test } from 'node:test'
import assert from 'node:assert/strict'
import { BUNDLES, format, pluralForm, tp } from '../../desktop/src/i18n.js'

test('all 14 locales are bundled', () => {
  assert.deepEqual(Object.keys(BUNDLES).sort(), [
    'ar',
    'de',
    'en',
    'es',
    'fr',
    'it',
    'ja',
    'ko',
    'pt',
    'ru',
    'tr',
    'uk',
    'zh',
    'zh-hant',
  ])
})

test('format replaces named placeholders and leaves unknown ones', () => {
  assert.equal(format('“{value}” is not valid', { value: 'a b' }), '“a b” is not valid')
  assert.equal(format('hello {missing}'), 'hello {missing}')
})

test('plural forms', () => {
  assert.equal(pluralForm('ru', 1), 'one')
  assert.equal(pluralForm('ru', 3), 'few')
  assert.equal(pluralForm('ru', 11), 'many')
  assert.equal(pluralForm('en', 2), 'other')
})

test('tp selects the nested variant and formats params', () => {
  const t = (key) => ({ 'chat.games_count.few': '{count} игры' })[key] ?? key
  assert.equal(tp(t, 'chat.games_count', 'ru', 3, { count: 3 }), '3 игры')
})

test('the English fallback sidebar label is the Backloggd brand', async () => {
  const { FALLBACK } = await import('../../desktop/src/lib/ui.js')
  assert.equal(FALLBACK['nav.games'], 'Backloggd')
})

test('isRtlLocale detects Arabic and ignores other locales', async () => {
  const { isRtlLocale } = await import('../../desktop/src/i18n.js')
  assert.equal(isRtlLocale('ar'), true)
  assert.equal(isRtlLocale('ar-SA'), true)
  assert.equal(isRtlLocale('en'), false)
  assert.equal(isRtlLocale('ru'), false)
  assert.equal(isRtlLocale('zh-hant'), false)
  assert.equal(isRtlLocale(null), false)
})
