import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ageText } from '../../desktop/src/lib/time.js'

const NOW = Date.parse('2026-12-08T12:00:00Z')
const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const ago = (ms) => new Date(NOW - ms).toISOString()
const rtf = (locale, value, unit) =>
  new Intl.RelativeTimeFormat(locale, { numeric: 'auto', style: 'short' }).format(value, unit)

test('sync age is empty without a usable timestamp', () => {
  assert.equal(ageText(null, NOW, 'en'), '')
  assert.equal(ageText(undefined, NOW, 'en'), '')
  assert.equal(ageText('garbage', NOW, 'en'), '')
})

test('sync age is localized for the active locale', () => {
  const at = ago(2 * HOUR)
  assert.equal(ageText(at, NOW, 'ru'), rtf('ru', -2, 'hour'))
  assert.equal(ageText(at, NOW, 'en'), rtf('en', -2, 'hour'))
  assert.notEqual(ageText(at, NOW, 'ru'), ageText(at, NOW, 'en'))
})

test('sync age picks minutes, hours and days', () => {
  assert.equal(ageText(ago(30 * MINUTE), NOW, 'en'), rtf('en', -30, 'minute'))
  assert.equal(ageText(ago(5 * HOUR), NOW, 'en'), rtf('en', -5, 'hour'))
  assert.equal(ageText(ago(3 * DAY), NOW, 'en'), rtf('en', -3, 'day'))
})

test('a clock-skewed timestamp never reads as the future', () => {
  assert.equal(ageText(ago(-2 * HOUR), NOW, 'en'), rtf('en', 0, 'minute'))
})
