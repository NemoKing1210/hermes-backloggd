const BASE = '/api/plugins/hermes-backloggd'

let restRef = null
let apiRef = null

/** Wire the host door once, from `register(ctx)`. */
export function setRest(fn) {
  restRef = fn
  apiRef = null
}

/** The shared client; calls reject until `setRest` ran. */
export function getApi() {
  if (!apiRef) {
    apiRef = createApi((path, opts) => {
      if (!restRef) return Promise.reject(new Error('plugin is not ready'))
      return restRef(path, opts)
    })
  }
  return apiRef
}

export function qs(params = {}) {
  const parts = []
  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined || value === '') continue
    const encoded = Array.isArray(value) ? value.join(',') : value
    parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(encoded)}`)
  }
  return parts.join('&')
}

function withQuery(path, params) {
  const query = qs(params)
  return query ? `${path}?${query}` : path
}

export function createApi(rest) {
  const call = (path, opts) => rest(path, opts)
  const get = (path, params) => call(withQuery(path, params))
  const post = (path, body = {}) => call(path, { method: 'POST', body })

  return {
    health: () => get('/health'),
    config: () => get('/config'),
    saveConfig: (patch) => call('/config', { method: 'PUT', body: { patch } }),
    previewAccount: (value) => post('/account/preview', { value }),
    setAccount: (value) => post('/account', { value }),
    setClientLocale: (locale) => post('/client-locale', { locale }),
    overview: () => get('/overview'),
    games: (params) => get('/games', params),
    game: (id) => get(`/games/${encodeURIComponent(id)}`),
    similar: (id, params) => get(`/similar/${encodeURIComponent(id)}`, params),
    stats: () => get('/stats'),
    suggest: (params) => get('/suggest', params),
    meta: (slugs) => get('/meta', { slugs }),
    steamStatus: () => get('/steam/status'),
    steamGame: (title, params) => get('/steam/game', { title, ...params }),
    steamPrefetch: (titles, limit) => get('/steam/prefetch', { titles: titles.join('|'), limit }),
    hltb: (titles) => get('/hltb', { titles: titles.join('|') }),
    sync: () => post('/sync'),
    syncStatus: () => get('/sync/status'),
    cancelSync: () => post('/sync/cancel'),
    clearCache: (kind) => post('/cache/clear', { kind }),
    exportUrl: (format = 'json') => `${BASE}/export?format=${encodeURIComponent(format)}`,
    wishlistIcsUrl: () => `${BASE}/wishlist.ics`,
    diagnostics: () => get('/diagnostics'),
    history: () => get('/history'),
    saveOverlay: (slug, body) =>
      call(`/overlay/${encodeURIComponent(slug)}`, { method: 'PUT', body }),
    deleteOverlay: (slug) => call(`/overlay/${encodeURIComponent(slug)}`, { method: 'DELETE' }),
    trash: () => get('/trash'),
    restoreTrash: (id) => post('/trash/restore', { id }),
    deleteTrash: (id) => post('/trash/delete', { id }),
    importLibrary: (body) => post('/import', body),
    backups: () => get('/backups'),
    restoreBackup: (name) => post('/backups/restore', { name }),
    deleteBackup: (name) => post('/backups/delete', { name }),
    notificationsStatus: () => get('/notifications/status'),
    saveNotifications: (settings) => call('/notifications', { method: 'PUT', body: settings }),
    testNotifications: (target) => post('/notifications/test', target ? { target } : {}),
    profiles: () => get('/profiles'),
    createProfile: () => post('/profiles/create'),
    linkProfile: (name, apply = false) =>
      call('/profiles/link', { method: 'PUT', body: { name, apply } }),
    applyProfile: (name) => post('/profiles/apply', { name }),
    unlinkProfile: () => call('/profiles/link', { method: 'DELETE' }),
    auth: () => get('/auth'),
    connectManual: (cookie) => post('/auth/manual', { cookie }),
    connectBrowser: () => post('/auth/browser', {}),
    disconnectAuth: () => call('/auth', { method: 'DELETE' }),
    gameLog: (id) => get(`/games/${encodeURIComponent(id)}/log`),
    write: (body) => post('/writes', body),
    pending: () => get('/pending'),
    approvePending: (id) => post(`/pending/${encodeURIComponent(id)}/approve`, {}),
    rejectPending: (id) => post(`/pending/${encodeURIComponent(id)}/reject`, {}),
  }
}
