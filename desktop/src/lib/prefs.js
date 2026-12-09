const KEY = 'hermes-backloggd.prefs'
const TAB_KEY = 'hermes-backloggd.tab'
const TABS = new Set(['library', 'stats'])

export function defaultFilters(config) {
  const appearance = config?.appearance ?? {}
  const size = Number(appearance.pageSize)
  const section = appearance.defaultSection ?? 'all'
  return {
    section,
    rating: null,
    favorites: false,
    q: '',
    sort: appearance.defaultSort ?? 'played',
    view: appearance.defaultView ?? 'grid',
    limit: Number.isFinite(size) && size > 0 ? size : 48,
    offset: 0,
    seed: 0,
  }
}

function readRaw(storage, key = KEY) {
  try {
    if (typeof storage?.getItem === 'function') return storage.getItem(key)
    if (typeof storage?.get === 'function') return storage.get(key)
  } catch {
    return null
  }
  return null
}

export function loadPrefs(storage) {
  const raw = readRaw(storage)
  if (raw && typeof raw === 'object') return raw
  if (typeof raw !== 'string' || !raw) return {}
  try {
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

export function clearPrefs(storage, keys = []) {
  const current = loadPrefs(storage)
  const next = { ...current }
  try {
    for (const key of keys) delete next[key]
    if (typeof storage?.setItem === 'function') storage.setItem(KEY, JSON.stringify(next))
    else if (typeof storage?.set === 'function') storage.set(KEY, next)
  } catch {
    // preferences are a convenience; a failing store must not break the page
  }
  return next
}

export function savePrefs(storage, prefs) {
  const payload = { view: prefs.view, limit: prefs.limit, sort: prefs.sort }
  try {
    if (typeof storage?.setItem === 'function') storage.setItem(KEY, JSON.stringify(payload))
    else if (typeof storage?.set === 'function') storage.set(KEY, payload)
  } catch {
    // preferences are a convenience; a failing store must not break the page
  }
  return payload
}

/** The last visible tab, so reopening the plugin returns where you were. */
export function loadTab(storage) {
  const raw = readRaw(storage, TAB_KEY)
  const value = typeof raw === 'string' ? raw : raw?.tab
  return TABS.has(value) ? value : 'library'
}

export function saveTab(storage, tab) {
  if (!TABS.has(tab)) return tab
  try {
    if (typeof storage?.setItem === 'function') storage.setItem(TAB_KEY, tab)
    else if (typeof storage?.set === 'function') storage.set(TAB_KEY, tab)
  } catch {
    // a preference is a convenience; a failing store must not break the page
  }
  return tab
}
