import { test } from 'node:test'
import assert from 'node:assert/strict'
import { qs, createApi } from '../../desktop/src/api.js'
import { defaultFilters, loadPrefs, savePrefs } from '../../desktop/src/lib/prefs.js'

test('qs skips empties and joins arrays', () => {
  assert.equal(qs({ a: 1, b: null, c: '', d: ['x', 'y'], e: undefined }), 'a=1&d=x%2Cy')
})

test('api builds paths and methods', async () => {
  const calls = []
  const rest = async (path, opts) => {
    calls.push([path, opts])
    return {}
  }
  const api = createApi(rest)
  await api.games({ section: 'backlog', limit: 24 })
  await api.saveConfig({ appearance: { gap: 4 } })
  await api.setAccount('someone')
  await api.clearCache('steam')
  assert.deepEqual(calls[0], ['/games?section=backlog&limit=24', undefined])
  assert.deepEqual(calls[1], [
    '/config',
    { method: 'PUT', body: { patch: { appearance: { gap: 4 } } } },
  ])
  assert.deepEqual(calls[2], ['/account', { method: 'POST', body: { value: 'someone' } }])
  assert.deepEqual(calls[3], ['/cache/clear', { method: 'POST', body: { kind: 'steam' } }])
})

test('api exposes the librarian profile routes', async () => {
  const calls = []
  const rest = async (path, opts) => {
    calls.push([path, opts])
    return {}
  }
  const api = createApi(rest)
  await api.profiles()
  await api.createProfile()
  await api.linkProfile('other', true)
  await api.applyProfile('other')
  await api.unlinkProfile()
  assert.deepEqual(calls[0], ['/profiles', undefined])
  assert.deepEqual(calls[1], ['/profiles/create', { method: 'POST', body: {} }])
  assert.deepEqual(calls[2], [
    '/profiles/link',
    { method: 'PUT', body: { name: 'other', apply: true } },
  ])
  assert.deepEqual(calls[3], ['/profiles/apply', { method: 'POST', body: { name: 'other' } }])
  assert.deepEqual(calls[4], ['/profiles/link', { method: 'DELETE' }])
})

test('api exposes auth, write and pending routes', async () => {
  const calls = []
  const rest = async (path, opts) => {
    calls.push([path, opts])
    return {}
  }
  const api = createApi(rest)
  await api.auth()
  await api.connectManual('_backloggd_session=abc')
  await api.connectBrowser()
  await api.disconnectAuth()
  await api.gameLog('hades')
  await api.write({ operation: 'status', game: 'hades', fields: { status: 'backlog' } })
  await api.pending()
  await api.approvePending('p1')
  await api.rejectPending('p2')
  assert.deepEqual(calls[0], ['/auth', undefined])
  assert.deepEqual(calls[1], [
    '/auth/manual',
    { method: 'POST', body: { cookie: '_backloggd_session=abc' } },
  ])
  assert.deepEqual(calls[2], ['/auth/browser', { method: 'POST', body: {} }])
  assert.deepEqual(calls[3], ['/auth', { method: 'DELETE' }])
  assert.deepEqual(calls[4], ['/games/hades/log', undefined])
  assert.deepEqual(calls[5], [
    '/writes',
    {
      method: 'POST',
      body: { operation: 'status', game: 'hades', fields: { status: 'backlog' } },
    },
  ])
  assert.deepEqual(calls[6], ['/pending', undefined])
  assert.deepEqual(calls[7], ['/pending/p1/approve', { method: 'POST', body: {} }])
  assert.deepEqual(calls[8], ['/pending/p2/reject', { method: 'POST', body: {} }])
})

test('default filters follow config', () => {
  const f = defaultFilters({ appearance: { defaultSort: 'rating', defaultView: 'list' } })
  assert.equal(f.sort, 'rating')
  assert.equal(f.view, 'list')
  assert.equal(f.section, 'all')
  assert.equal(f.rating, null)
  assert.equal(f.limit, 48)
})

test('default filters seed the page size from the configured page size', () => {
  const f = defaultFilters({ appearance: { pageSize: 72 } })
  assert.equal(f.limit, 72)
  assert.equal('pageSize' in f, false)
})

test('prefs round-trip only the per-device view', () => {
  const store = new Map()
  const storage = { get: (key) => store.get(key), set: (key, value) => store.set(key, value) }
  savePrefs(storage, { view: 'list', limit: 24, sort: 'rating', transient: 'x' })
  assert.deepEqual(loadPrefs(storage), { view: 'list', limit: 24, sort: 'rating' })
})

test('corrupt prefs fall back to defaults', () => {
  const storage = { get: () => 'not json' }
  assert.deepEqual(loadPrefs(storage), {})
})
