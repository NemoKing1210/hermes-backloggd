const HOUR = 3_600_000

/** Hours between automatic syncs, per ``data.autoSync``; absent means "never". */
export const CADENCE = { '6h': 6, daily: 24, weekly: 168 }

/** True when the configured cadence says a background sync is due now. */
export function autoSyncDue(config, health, now = Date.now()) {
  const hours = CADENCE[config?.data?.autoSync ?? 'daily']
  if (!hours || !health?.has_library) return false
  const then = Date.parse(health?.synced_at ?? '')
  if (Number.isNaN(then)) return false
  return now - then > hours * HOUR
}

/**
 * Identifies a sync that has finished, so the page can refresh exactly once
 * per run instead of on every status poll.
 */
export function syncKey(status) {
  if (!status || status.running) return ''
  return typeof status.finished_at === 'string' ? status.finished_at : ''
}
