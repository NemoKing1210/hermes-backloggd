import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createStaticBackend, PreviewApiError } from '../../preview/static-api.js'

function memoryStorage() {
  const store = new Map()
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
  }
}

function makeBackend(syncDelay = 1) {
  return createStaticBackend({ storageKey: 'preview-test', storage: memoryStorage(), syncDelay })
}

async function waitForSync(backend) {
  for (let attempt = 0; attempt < 300; attempt += 1) {
    const status = await backend.request('/sync/status')
    if (!status.running) return status
    await new Promise((resolve) => setTimeout(resolve, 5))
  }
  throw new Error('sync did not finish')
}

test('static preview seeds the demo scenario and serves every read route', async () => {
  const backend = makeBackend()
  const health = await backend.request('/health')
  assert.equal(health.version, '1.1.0')
  assert.equal(health.has_library, true)
  assert.ok(health.games >= 25)

  const overview = await backend.request('/overview')
  assert.equal(overview.total, health.games)
  assert.equal(overview.stale, false)

  const page = await backend.request('/games?section=backlog&sort=title&limit=2')
  assert.equal(page.items.length, 2)
  assert.equal(page.total, 5)

  const stats = await backend.request('/stats')
  assert.equal(stats.totals.total, health.games)
  assert.ok(stats.genres.length)
  assert.ok(stats.series.length)

  const meta = await backend.request('/meta?slugs=hades,celeste')
  assert.ok(meta.hades.community_rating)
  assert.ok(meta.celeste.genres.length)

  const hltb = await backend.request('/hltb?titles=Hades%7CCeleste')
  assert.ok(hltb.Hades.main > 0)

  const steam = await backend.request('/steam/game?title=Hades')
  assert.equal(steam.available, true)
  assert.ok(steam.screenshots.length)

  const detail = await backend.request('/games/hades')
  assert.equal(detail.game.title, 'Hades')
  assert.ok(detail.series.some((item) => item.slug === 'hades-ii'))

  const similar = await backend.request('/similar/hades')
  assert.ok(similar.items.length)
  const suggest = await backend.request('/suggest')
  assert.ok(suggest.items.length)
})

test('static preview scenarios cover bare, stale and empty onboarding', async () => {
  const backend = makeBackend()
  await backend.request('/__preview/reset', { method: 'POST', body: { scenario: 'bare' } })
  assert.equal((await backend.request('/health')).games, 5)
  assert.equal((await backend.request('/meta?slugs=hades')).hades, null)
  assert.equal(await backend.request('/steam/game?title=Hades'), null)

  await backend.request('/__preview/reset', { method: 'POST', body: { scenario: 'stale' } })
  assert.equal((await backend.request('/overview')).stale, true)

  await backend.request('/__preview/reset', { method: 'POST', body: { scenario: 'empty' } })
  assert.equal((await backend.request('/health')).configured, false)
  await assert.rejects(
    () => backend.request('/overview'),
    (error) => error instanceof PreviewApiError && error.code === 'cache_missing',
  )

  const preview = await backend.request('/account/preview', {
    method: 'POST',
    body: { value: 'new_player' },
  })
  assert.equal(preview.username, 'new_player')
  await backend.request('/account', { method: 'POST', body: { value: '@new_player' } })
  assert.equal((await backend.request('/health')).configured, true)
  await backend.request('/sync', { method: 'POST', body: {} })
  const status = await waitForSync(backend)
  assert.equal(status.phase, 'done')
  assert.equal((await backend.request('/health')).has_library, true)
})

test('static preview persists config, clears caches and exports the library', async () => {
  const backend = makeBackend()
  const saved = await backend.request('/config', {
    method: 'PUT',
    body: { patch: { appearance: { pageSize: 12 }, data: { autoSync: 'off' } } },
  })
  assert.equal(saved.appearance.pageSize, 12)
  assert.equal(saved.data.autoSync, 'off')

  const cleared = await backend.request('/cache/clear', { method: 'POST', body: { kind: 'meta' } })
  assert.deepEqual(cleared.cleared, ['meta'])
  assert.equal((await backend.request('/meta?slugs=hades')).hades, null)

  const exported = await backend.request('/export?format=json')
  assert.ok(JSON.parse(exported.body).games.hades)
  const csv = await backend.request('/export?format=csv')
  assert.match(csv.body, /Hades/)
  assert.equal(csv.mediaType, 'text/csv')

  const diagnostics = await backend.request('/diagnostics')
  assert.equal(diagnostics.caches.meta, false)
  assert.equal(diagnostics.caches.library, true)
})
