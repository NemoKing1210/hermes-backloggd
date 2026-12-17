import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../../desktop/src/${path}`, import.meta.url), 'utf8')

test('connection card exposes browser and manual auth plus bot confirmation', () => {
  assert.ok(existsSync(new URL('../../desktop/src/components/ConnectionCard.js', import.meta.url)))
  const source = read('components/ConnectionCard.js')
  assert.match(source, /export function ConnectionCard/)
  assert.match(source, /api\.connectBrowser/)
  assert.match(source, /api\.connectManual/)
  assert.match(source, /api\.disconnectAuth/)
  assert.match(source, /api\.auth\(\)/)
  assert.match(source, /type:\s*'password'/)
  assert.match(source, /writes:\s*\{\s*confirmBots/)
  assert.doesNotMatch(source, /<[A-Z]/)
})

test('pending writes list approves and rejects through the api', () => {
  assert.ok(existsSync(new URL('../../desktop/src/components/PendingWrites.js', import.meta.url)))
  const source = read('components/PendingWrites.js')
  assert.match(source, /export function PendingWrites/)
  assert.match(source, /api\.approvePending/)
  assert.match(source, /api\.rejectPending/)
  assert.match(source, /pendingText/)
  assert.match(source, /pendingStatusKey/)
  assert.doesNotMatch(source, /<[A-Z]/)
})

test('game actions guard on auth, prefill the log, write and confirm removal', () => {
  assert.ok(existsSync(new URL('../../desktop/src/components/GameActions.js', import.meta.url)))
  const source = read('components/GameActions.js')
  assert.match(source, /export function GameActions/)
  assert.match(source, /api\.auth\(\)/)
  assert.match(source, /api\.gameLog\(game\.id\)/)
  assert.match(source, /api\.write\(/)
  assert.match(source, /writeFields/)
  assert.match(source, /WRITE_STATUSES/)
  assert.match(source, /ConfirmDialog/)
  assert.match(source, /!connected/)
  assert.doesNotMatch(source, /<[A-Z]/)
})

test('game actions wait for the current log and surface load failures', () => {
  const source = read('components/GameActions.js')
  assert.match(source, /logQuery\.isPending/)
  assert.match(source, /logQuery\.error/)
  assert.match(source, /const ready = /)
  assert.match(source, /disabled: busy \|\| !ready/)
})

test('settings account section hosts connection and pending components', () => {
  const source = read('pages/settings/AccountSection.js')
  assert.match(source, /ConnectionCard/)
  assert.match(source, /PendingWrites/)
  assert.match(source, /save/)
})

test('game page and app mount the write UI', () => {
  const game = read('pages/GamePage.js')
  assert.match(game, /import \{ GameActions \}/)
  assert.match(game, /jsx\(GameActions/)
  const app = read('pages/App.js')
  assert.match(app, /PendingWrites/)
  assert.match(app, /compact:\s*true/)
})

test('write UI styles stay token-only and namespaced', () => {
  const css = read('styles.css')
  for (const cls of ['.hg-connection', '.hg-pending', '.hg-game-actions']) {
    assert.ok(css.includes(cls), cls)
  }
})
