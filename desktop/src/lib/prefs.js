const KEY = 'hermes-backloggd.prefs'

export function defaultFilters(config) {
  const appearance = config?.appearance ?? {}
  const size = Number(appearance.pageSize)
  return {
    section: 'all',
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

function readRaw(storage) {
  try {
    if (typeof storage?.getItem === 'function') return storage.getItem(KEY)
    if (typeof storage?.get === 'function') return storage.get(KEY)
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
