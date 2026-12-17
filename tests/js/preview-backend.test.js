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
  assert.equal(health.version, '1.4.0')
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

test('static preview serves history, overlay, notifications, budget, import and ics', async () => {
  const { engine, downloads } = makeBackend()
  const history = await engine.request('/history')
  assert.ok(history.snapshots.length)

  const stats = await engine.request('/stats')
  assert.ok(stats.budget)
  assert.equal(typeof stats.budget.coverage.total, 'number')

  const saved = await engine.request('/overlay/hades', {
    method: 'PUT',
    body: { note: 'preview note', tags: ['cozy'], queue: true, completed_at: '2026-12-01' },
  })
  assert.equal(saved.personal.note, 'preview note')
  const detail = await engine.request('/games/hades')
  assert.equal(detail.game.personal.note, 'preview note')

  await engine.request('/overlay/hades', { method: 'DELETE' })
  const trash = await engine.request('/trash')
  assert.equal(trash.items.length, 1)
  await engine.request('/trash/restore', { method: 'POST', body: { id: trash.items[0].id } })
  assert.equal((await engine.request('/games/hades')).game.personal.note, 'preview note')

  const status = await engine.request('/notifications/status')
  assert.equal(status.available, true)
  assert.ok('preview' in status)
  const updated = await engine.request('/notifications', {
    method: 'PUT',
    body: { enabled: true, time: '08:15', target: 'telegram:1', schedule: 'daily' },
  })
  assert.equal(updated.enabled, true)
  assert.equal(updated.time, '08:15')
  assert.deepEqual(await engine.request('/notifications/test', { method: 'POST', body: {} }), {
    ok: true,
  })

  const payload = JSON.stringify({ games: { hades: { title: 'Hades', rating: 5 } } })
  const preview = await engine.request('/import', {
    method: 'POST',
    body: { data: payload, mode: 'merge', preview: true },
  })
  assert.equal(preview.applied, false)
  assert.equal(preview.updated, 1)
  const applied = await engine.request('/import', {
    method: 'POST',
    body: { data: payload, mode: 'merge', preview: false },
  })
  assert.equal(applied.applied, true)
  assert.ok(applied.backup)
  assert.ok((await engine.request('/backups')).items.length)
  assert.equal((await engine.request('/games/hades')).game.rating, 5)

  const ics = await engine.request('/wishlist.ics')
  assert.equal(ics, null)
  const download = downloads.at(-1)
  assert.equal(download.filename, 'backloggd-wishlist.ics')
  assert.match(download.contentType, /^text\/calendar/)
})

test('static preview serves librarian profile routes', async () => {
  const { engine } = makeBackend()
  await engine.reset('demo')
  const config = await engine.request('/config')
  assert.equal(config.librarian.profile, '')

  const status = await engine.request('/profiles')
  assert.equal(status.available, true)
  assert.equal(status.current, 'default')
  assert.equal(status.linked, '')
  assert.ok(status.profiles.some((item) => item.id === 'default'))

  const created = await engine.request('/profiles/create', { method: 'POST', body: {} })
  assert.equal(created.linked, 'backloggd')
  assert.equal(created.result.created, 'backloggd')
  assert.ok(created.result.applied.files.includes('SOUL.md'))
  assert.ok(created.result.applied.files.includes('plugin-data/library.json'))
  assert.ok(created.profiles.some((item) => item.id === 'backloggd' && item.isLinked))

  const linked = await engine.request('/profiles/link', {
    method: 'PUT',
    body: { name: 'default', apply: false },
  })
  assert.equal(linked.linked, 'default')
  assert.deepEqual(linked.result, { linked: 'default', applied: null })

  const applied = await engine.request('/profiles/apply', {
    method: 'POST',
    body: { name: 'default' },
  })
  assert.equal(applied.result.profile, 'default')
  assert.ok(Array.isArray(applied.result.warnings))

  const unlinked = await engine.request('/profiles/link', { method: 'DELETE' })
  assert.equal(unlinked.linked, '')
  assert.ok(unlinked.profiles.every((item) => !item.isLinked))

  await assert.rejects(
    () =>
      engine.request('/profiles/link', {
        method: 'PUT',
        body: { name: '../x', apply: false },
      }),
    (error) => error instanceof PreviewApiError && error.code === 'validation_error',
  )
})

test('static preview serves auth, writes and pending routes', async () => {
  const { engine, clock } = makeBackend()
  await engine.reset('demo')
  let auth = await engine.request('/auth')
  assert.equal(auth.connected, false)
  assert.equal(auth.browserAvailable, true)
  await assert.rejects(
    () => engine.request('/games/hades/log'),
    (error) => error instanceof PreviewApiError && error.code === 'auth_required',
  )

  auth = await engine.request('/auth/manual', {
    method: 'POST',
    body: { cookie: '_backloggd_session=abc' },
  })
  assert.equal(auth.connected, true)
  assert.equal(auth.source, 'manual')
  const log = await engine.request('/games/hades/log')
  assert.equal(log.log.exists, true)
  assert.equal(log.log.playthrough_id, 1)

  const written = await engine.request('/writes', {
    method: 'POST',
    body: { operation: 'status', game: 'hades', fields: { status: 'backlog' } },
  })
  assert.equal(written.ok, true)
  assert.deepEqual(written.game.lists, ['backlog'])
  await engine.request('/writes', {
    method: 'POST',
    body: { operation: 'rate', game: 'hades', fields: { rating: 8 } },
  })
  assert.equal((await engine.request('/games/hades')).game.rating, 8)

  await engine.request('/config', {
    method: 'PUT',
    body: { patch: { writes: { confirmBots: true } } },
  })
  const queued = await engine.request('/writes', {
    method: 'POST',
    body: { operation: 'favorite', game: 'hades', fields: { favorite: true }, source: 'tool' },
  })
  assert.equal(queued.pending.status, 'pending')
  const listed = await engine.request('/pending')
  assert.equal(listed.items[0].id, queued.pending.id)
  const approved = await engine.request(`/pending/${queued.pending.id}/approve`, {
    method: 'POST',
    body: {},
  })
  assert.equal(approved.status, 'done')
  assert.equal((await engine.request('/games/hades')).game.favorite, true)

  const queuedTwo = await engine.request('/writes', {
    method: 'POST',
    body: { operation: 'rate', game: 'hades', fields: { rating: 5 }, source: 'tool' },
  })
  const rejected = await engine.request(`/pending/${queuedTwo.pending.id}/reject`, {
    method: 'POST',
    body: {},
  })
  assert.equal(rejected.status, 'rejected')

  const removed = await engine.request('/writes', {
    method: 'POST',
    body: { operation: 'remove', game: 'celeste' },
  })
  assert.equal(removed.removed, true)
  await assert.rejects(
    () => engine.request('/games/celeste'),
    (error) => error instanceof PreviewApiError && error.code === 'game_not_found',
  )

  const browser = await engine.request('/auth/browser', { method: 'POST', body: {} })
  assert.equal(browser.source, 'browser')
  const disconnected = await engine.request('/auth', { method: 'DELETE' })
  assert.equal(disconnected.connected, false)
  await assert.rejects(
    () =>
      engine.request('/writes', {
        method: 'POST',
        body: { operation: 'status', game: 'hades', fields: { status: 'backlog' } },
      }),
    (error) => error instanceof PreviewApiError && error.code === 'auth_required',
  )
  void clock
})
