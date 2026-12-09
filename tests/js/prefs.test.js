import { test } from 'node:test'
import assert from 'node:assert/strict'
import { clearPrefs, loadPrefs, loadTab, saveTab } from '../../desktop/src/lib/prefs.js'

function memoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial))
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
  }
}

test('the tab survives a reload and defaults to the library', () => {
  assert.equal(loadTab(memoryStorage()), 'library')
  const storage = memoryStorage()
  saveTab(storage, 'stats')
  assert.equal(loadTab(storage), 'stats')
})

test('an unknown or corrupt tab falls back to the library', () => {
  assert.equal(loadTab(memoryStorage({ 'hermes-backloggd.tab': 'settings' })), 'library')
  assert.equal(loadTab(memoryStorage({ 'hermes-backloggd.tab': '{nope' })), 'library')
  assert.equal(loadTab(null), 'library')
})

test('the tab works with object-shaped plugin storage', () => {
  const map = new Map()
  const storage = { get: (key) => map.get(key), set: (key, value) => map.set(key, value) }
  saveTab(storage, 'stats')
  assert.equal(loadTab(storage), 'stats')
})

test('clearPrefs removes only the named overrides', () => {
  const storage = memoryStorage({
    'hermes-backloggd.prefs': JSON.stringify({ view: 'list', sort: 'title', limit: 72 }),
  })
  assert.deepEqual(clearPrefs(storage, ['view']), { sort: 'title', limit: 72 })
  assert.deepEqual(loadPrefs(storage), { sort: 'title', limit: 72 })
})

test('clearPrefs survives object storage, missing storage and a throwing store', () => {
  const map = new Map([['hermes-backloggd.prefs', { view: 'grid' }]])
  const objectStore = { get: (key) => map.get(key), set: (key, value) => map.set(key, value) }
  assert.deepEqual(clearPrefs(objectStore, ['view']), {})
  assert.doesNotThrow(() => clearPrefs(null, ['view']))
  const throwing = {
    getItem: () => {
      throw new Error('denied')
    },
    setItem: () => {
      throw new Error('denied')
    },
  }
  assert.doesNotThrow(() => clearPrefs(throwing, ['view']))
})

test('a throwing store never breaks the page', () => {
  const storage = {
    getItem: () => {
      throw new Error('denied')
    },
    setItem: () => {
      throw new Error('denied')
    },
  }
  assert.equal(loadTab(storage), 'library')
  assert.doesNotThrow(() => saveTab(storage, 'stats'))
})
