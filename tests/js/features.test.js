import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../../desktop/src/${path}`, import.meta.url), 'utf8')

test('profile section is wired into settings with create, link, apply and unlink', () => {
  const page = read('pages/SettingsPage.js')
  assert.match(page, /ProfileSection/)
  assert.match(page, /settings\.profile/)
  const section = read('pages/settings/ProfileSection.js')
  for (const token of [
    'api.profiles',
    'createProfile',
    'linkProfile',
    'applyProfile',
    'unlinkProfile',
    "role: 'alert'",
    "role: 'status'",
    'profile_create',
    'profile_link',
    'profile_apply',
    'profile_unlink',
    'profile_apply_on_link',
    'ConfirmDialog',
  ]) {
    assert.ok(section.includes(token), `ProfileSection must include ${token}`)
  }
})

test('notifications section is wired into settings with errors and preview', () => {
  const page = read('pages/SettingsPage.js')
  assert.match(page, /NotificationsSection/)
  assert.match(page, /settings\.notifications/)
  const section = read('pages/settings/NotificationsSection.js')
  for (const token of [
    'notificationsStatus',
    'saveNotifications',
    'testNotifications',
    "role: 'alert'",
    'notify_preview',
    'notify_enabled',
    'notify_target',
    'notify_schedule',
    'notify_weekday',
    'notify_suggestions',
    'notify_stale',
  ]) {
    assert.ok(section.includes(token), `NotificationsSection must include ${token}`)
  }
})

test('data settings expose import, backups, trash, ics and quarantined files', () => {
  const section = read('pages/settings/DataSection.js')
  for (const token of [
    'importLibrary',
    'backups',
    'restoreBackup',
    'deleteBackup',
    'restoreTrash',
    'deleteTrash',
    'wishlistIcsUrl',
    'import_summary',
    'import_errors',
    "role: 'alert'",
    'corrupt_files',
    "type: 'file'",
  ]) {
    assert.ok(section.includes(token), `DataSection must include ${token}`)
  }
})

test('game page opens the personal overlay through a modal dialog', () => {
  const page = read('pages/GamePage.js')
  assert.match(page, /PersonalDialog/)
  assert.match(page, /hg-hero__note/)
  assert.match(page, /personal\.open/)
  const dialog = read('components/PersonalDialog.js')
  for (const token of [
    'DialogContent',
    'saveOverlay',
    'deleteOverlay',
    'personal.note',
    'personal.tags',
    'personal.queue',
    'personal.completed',
    "role: 'alert'",
    "role: 'status'",
  ]) {
    assert.ok(dialog.includes(token), `PersonalDialog must include ${token}`)
  }
})

test('statistics page renders budget and history cards with error states', () => {
  const page = read('pages/StatsPage.js')
  for (const token of [
    'history',
    'budget',
    'budgetView',
    'historyView',
    'stats.budget_coverage',
    'stats.history_empty',
    'errorText(t, historyQuery.error)',
  ]) {
    assert.ok(page.includes(token), `StatsPage must include ${token}`)
  }
})

test('play dialog translates backend errors instead of a generic message', () => {
  const dialog = read('components/PlayDialog.js')
  assert.match(dialog, /errorText\(t, error\)/)
})
