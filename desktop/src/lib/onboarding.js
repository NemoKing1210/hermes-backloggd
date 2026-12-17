const NAME = /^[A-Za-z0-9_-]{1,64}$/

export function nextOnboardingStep({ configured, hasLibrary }) {
  if (!configured) return 'connect'
  if (!hasLibrary) return 'sync'
  return 'ready'
}

export function validateAccountInput(value) {
  if (typeof value !== 'string') return false
  const raw = value.trim()
  if (!raw) return false
  if (raw.startsWith('@')) return NAME.test(raw.slice(1))
  if (/^https?:\/\//i.test(raw)) {
    let url
    try {
      url = new URL(raw)
    } catch {
      return false
    }
    const host = url.hostname.toLowerCase().replace(/^www\./, '')
    if (host !== 'backloggd.com') return false
    const parts = url.pathname.split('/').filter(Boolean)
    return parts.length === 2 && parts[0].toLowerCase() === 'u' && NAME.test(parts[1])
  }
  return NAME.test(raw)
}

/** Human sentence for a backend error code; falls back to the code itself. */
export function errorText(t, error) {
  let code = typeof error === 'string' ? error : error?.code || error?.body?.error
  if (code && typeof code === 'object') code = code.code
  if (typeof code !== 'string' || !code) code = 'unknown'
  const params = error?.params || error?.body?.params || error?.body?.error?.params || {}
  const key = `errors.${code}`
  const text = t(key, params)
  return !text || text === key ? t('errors.unknown', params) : text
}
