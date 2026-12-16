import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createStaticEngine, PreviewApiError } from '@nemoking/hermes-plugin-preview'
import dataset from '../../preview/scenarios.json' with { type: 'json' }
import staticBackend from '../../preview/static-backend.js'

function memoryStorage() {
  const store = new Map()
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
  }
}

function makeBackend() {
  const clock = { ms: Date.parse('2026-06-01T00:00:00Z') }
  const downloads = []
  const engine = createStaticEngine({
    backend: staticBackend,
    config: { storageKey: 'preview-test', apiBase: '/api/plugins/hermes-backloggd' },
    dataset,
    scenarios: Object.keys(dataset.scenarios).map((id) => ({ id })),
    storage: memoryStorage(),
    download: (payload) => downloads.push(payload),
    now: () => new Date(clock.ms),
  })
  return { engine, clock, downloads }
}

async function waitForSync(engine, clock) {
  for (let attempt = 0; attempt < 300; attempt += 1) {
    clock.ms += 1000
    const status = await engine.request('/sync/status')
    if (!status.running) return status
  }
  throw new Error('sync did not finish')
}

test('static preview seeds the demo scenario and serves every read route', async () => {
  const { engine } = makeBackend()
  const health = await engine.request('/health')
  assert.equal(health.version, '1.1.1')
  assert.equal(health.has_library, true)
  assert.ok(health.games >= 25)

  const overview = await engine.request('/overview')
  assert.equal(overview.total, health.games)
  assert.equal(overview.stale, false)

  const page = await engine.request('/games?section=backlog&sort=title&limit=2')
  assert.equal(page.items.length, 2)
  assert.equal(page.total, 5)

  const stats = await engine.request('/stats')
  assert.equal(stats.totals.total, health.games)
  assert.ok(stats.genres.length)
  assert.ok(stats.series.length)

  const meta = await engine.request('/meta?slugs=hades,celeste')
  assert.ok(meta.hades.community_rating)
  assert.ok(meta.celeste.genres.length)

  const hltb = await engine.request('/hltb?titles=Hades%7CCeleste')
  assert.ok(hltb.Hades.main > 0)

  const steam = await engine.request('/steam/game?title=Hades')
  assert.equal(steam.available, true)
  assert.ok(steam.screenshots.length)

  const detail = await engine.request('/games/hades')
  assert.equal(detail.game.title, 'Hades')
  assert.ok(detail.series.some((item) => item.slug === 'hades-ii'))

  const similar = await engine.request('/similar/hades')
  assert.ok(similar.items.length)
  const suggest = await engine.request('/suggest')
  assert.ok(suggest.items.length)
})

test('static preview scenarios cover bare, stale and empty onboarding', async () => {
  const { engine, clock } = makeBackend()
  await engine.reset('bare')
  assert.equal((await engine.request('/health')).games, 5)
  assert.equal((await engine.request('/meta?slugs=hades')).hades, null)
  assert.equal(await engine.request('/steam/game?title=Hades'), null)

  await engine.reset('stale')
  assert.equal((await engine.request('/overview')).stale, true)

  await engine.reset('empty')
  assert.equal((await engine.request('/health')).configured, false)
  await assert.rejects(
    () => engine.request('/overview'),
    (error) => error instanceof PreviewApiError && error.code === 'cache_missing',
  )

  const preview = await engine.request('/account/preview', {
    method: 'POST',
    body: { value: 'new_player' },
  })
  assert.equal(preview.username, 'new_player')
  await engine.request('/account', { method: 'POST', body: { value: '@new_player' } })
  assert.equal((await engine.request('/health')).configured, true)
  await engine.request('/sync', { method: 'POST', body: {} })
  const status = await waitForSync(engine, clock)
  assert.equal(status.phase, 'done')
  assert.equal((await engine.request('/health')).has_library, true)
})

test('static preview persists config, clears caches and exports the library', async () => {
  const { engine, downloads } = makeBackend()
  const saved = await engine.request('/config', {
    method: 'PUT',
    body: { patch: { appearance: { pageSize: 12 }, data: { autoSync: 'off' } } },
  })
  assert.equal(saved.appearance.pageSize, 12)
  assert.equal(saved.data.autoSync, 'off')

  const cleared = await engine.request('/cache/clear', { method: 'POST', body: { kind: 'meta' } })
  assert.deepEqual(cleared.cleared, ['meta'])
  assert.equal((await engine.request('/meta?slugs=hades')).hades, null)

  const jsonResult = await engine.request('/export?format=json')
  assert.equal(jsonResult, null)
  const exported = downloads.at(-1)
  assert.equal(exported.filename, 'backloggd-library.json')
  assert.equal(exported.contentType, 'application/json')
  assert.ok(JSON.parse(exported.content).games.hades)

  const csvResult = await engine.request('/export?format=csv')
  assert.equal(csvResult, null)
  const csv = downloads.at(-1)
  assert.equal(csv.filename, 'backloggd-library.csv')
  assert.match(csv.content, /Hades/)
  assert.equal(csv.contentType, 'text/csv')

  const diagnostics = await engine.request('/diagnostics')
  assert.equal(diagnostics.caches.meta, false)
  assert.equal(diagnostics.caches.library, true)
})
