import { format } from '../i18n.js'

/** Localized sentence for one suggestion reason, or '' when unknown. */
export function reasonLabel(reason, t) {
  const code = typeof reason === 'string' ? reason : reason?.code
  if (!code) return ''
  const key = `play.reason_${code}`
  const text = t(key)
  if (!text || text === key) return ''
  return format(text, reason?.params ?? {})
}
