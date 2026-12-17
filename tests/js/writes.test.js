import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  WRITE_OPERATIONS,
  WRITE_STATUSES,
  pendingStatusKey,
  pendingText,
  writeFields,
} from '../../desktop/src/lib/writes.js'

const t = (key, params) => (params ? `${key}:${JSON.stringify(params)}` : key)

test('write statuses and operations match the API', () => {
  assert.deepEqual(WRITE_STATUSES, [
    'playing',
    'completed',
    'backlog',
    'wishlist',
    'shelved',
    'abandoned',
    'retired',
    'played',
  ])
  assert.deepEqual(WRITE_OPERATIONS, ['add', 'status', 'rate', 'favorite', 'fields', 'remove'])
})

test('writeFields builds each operation payload', () => {
  assert.deepEqual(writeFields('add', { status: 'completed' }), { status: 'completed' })
  assert.deepEqual(writeFields('status', { status: 'backlog' }), { status: 'backlog' })
  assert.deepEqual(writeFields('rate', { rating: 9 }), { rating: 9 })
  assert.deepEqual(writeFields('rate', { rating: '9' }), { rating: 9 })
  assert.deepEqual(writeFields('rate', { rating: '' }), { rating: null })
  assert.deepEqual(writeFields('rate', { rating: null }), { rating: null })
  assert.deepEqual(writeFields('favorite', { favorite: true }), { favorite: true })
  assert.deepEqual(writeFields('favorite', {}), { favorite: false })
  assert.deepEqual(writeFields('remove', {}), {})
})

test('writeFields keeps provided field keys and converts numbers', () => {
  assert.deepEqual(
    writeFields('fields', {
      review: 'Great',
      reviewSpoilers: true,
      startDate: '2026-01-01',
      finishDate: '',
      platform: '6',
      hours: '',
      minutes: 30,
    }),
    {
      review: 'Great',
      reviewSpoilers: true,
      startDate: '2026-01-01',
      finishDate: '',
      platform: 6,
      hours: null,
      minutes: 30,
    },
  )
  assert.deepEqual(writeFields('fields', { review: 'Only review' }), { review: 'Only review' })
})

test('pendingText formats operations with the game title', () => {
  const game = { slug: 'hades', id: '1', title: 'Hades' }
  assert.equal(
    pendingText(t, { operation: 'status', game, params: { status: 'completed' } }),
    'writes.op_status · Hades · status.completed',
  )
  assert.equal(
    pendingText(t, { operation: 'rate', game, params: { rating: 9 } }),
    'writes.op_rate · Hades · 9',
  )
  assert.equal(
    pendingText(t, { operation: 'rate', game, params: { rating: null } }),
    'writes.op_rate · Hades · writes.unrated',
  )
  assert.equal(
    pendingText(t, { operation: 'favorite', game, params: { favorite: true } }),
    'writes.op_favorite · Hades · writes.value_on',
  )
  assert.equal(
    pendingText(t, { operation: 'remove', game, params: {} }),
    'writes.op_remove · Hades',
  )
  assert.equal(
    pendingText(t, { operation: 'fields', game, params: { review: 'x', startDate: '' } }),
    'writes.op_fields · Hades · writes.fields_count:{"count":2}',
  )
})

test('pendingStatusKey maps known statuses', () => {
  for (const status of ['pending', 'done', 'rejected', 'failed', 'expired']) {
    assert.equal(pendingStatusKey(status), `settings.pending_status_${status}`)
  }
  assert.equal(pendingStatusKey('unknown'), 'settings.pending_status_pending')
})
