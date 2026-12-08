import { test } from 'node:test'
import assert from 'node:assert/strict'
import { autoSyncDue, syncKey } from '../../desktop/src/lib/sync.js'

const NOW = Date.parse('2026-12-08T12:00:00Z')
const hoursAgo = (hours) => new Date(NOW - hours * 3_600_000).toISOString()

test('auto-sync follows the configured cadence', () => {
  const health = (hours) => ({ has_library: true, synced_at: hoursAgo(hours) })
  assert.equal(autoSyncDue({ data: { autoSync: 'daily' } }, health(25), NOW), true)
  assert.equal(autoSyncDue({ data: { autoSync: 'daily' } }, health(23), NOW), false)
  assert.equal(autoSyncDue({ data: { autoSync: '6h' } }, health(7), NOW), true)
  assert.equal(autoSyncDue({ data: { autoSync: 'weekly' } }, health(24 * 6), NOW), false)
  assert.equal(autoSyncDue({ data: { autoSync: 'weekly' } }, health(24 * 8), NOW), true)
})

test('auto-sync stays off when disabled, unconfigured or unreadable', () => {
  assert.equal(
    autoSyncDue(
      { data: { autoSync: 'off' } },
      { has_library: true, synced_at: hoursAgo(999) },
      NOW,
    ),
    false,
  )
  assert.equal(
    autoSyncDue({ data: { autoSync: 'daily' } }, { has_library: false, synced_at: null }, NOW),
    false,
  )
  assert.equal(
    autoSyncDue({ data: { autoSync: 'daily' } }, { has_library: true, synced_at: 'garbage' }, NOW),
    false,
  )
})

test('a finished sync has a stable key so the page refreshes once', () => {
  assert.equal(syncKey(null), '')
  assert.equal(syncKey({ running: true, finished_at: null }), '')
  assert.equal(syncKey({ running: false, finished_at: 't1' }), 't1')
  assert.notEqual(syncKey({ running: false, finished_at: 't2' }), 't1')
})
