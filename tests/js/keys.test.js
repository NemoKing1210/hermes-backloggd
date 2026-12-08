import { test } from 'node:test'
import assert from 'node:assert/strict'
import { shouldFocusSearch } from '../../desktop/src/lib/keys.js'

const key = (overrides = {}) => ({ key: '/', target: { tagName: 'DIV' }, ...overrides })

test('slash focuses search from anywhere on the page', () => {
  assert.equal(shouldFocusSearch(key()), true)
  assert.equal(shouldFocusSearch(key({ target: null })), true)
})

test('slash never steals a keystroke from an editable field', () => {
  for (const tagName of ['INPUT', 'TEXTAREA', 'SELECT']) {
    assert.equal(shouldFocusSearch(key({ target: { tagName } })), false)
  }
  assert.equal(shouldFocusSearch(key({ target: { isContentEditable: true } })), false)
})

test('modified slashes belong to the app', () => {
  assert.equal(shouldFocusSearch(key({ metaKey: true })), false)
  assert.equal(shouldFocusSearch(key({ ctrlKey: true })), false)
  assert.equal(shouldFocusSearch(key({ altKey: true })), false)
})

test('the slash respects composition and earlier handlers', () => {
  assert.equal(shouldFocusSearch(key({ isComposing: true })), false)
  assert.equal(shouldFocusSearch(key({ keyCode: 229 })), false)
  assert.equal(shouldFocusSearch(key({ defaultPrevented: true })), false)
})

test('other keys do nothing', () => {
  assert.equal(shouldFocusSearch(key({ key: 'k' })), false)
  assert.equal(shouldFocusSearch(null), false)
})
