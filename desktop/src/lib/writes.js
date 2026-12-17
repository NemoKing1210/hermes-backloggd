export const WRITE_STATUSES = [
  'playing',
  'completed',
  'backlog',
  'wishlist',
  'shelved',
  'abandoned',
  'retired',
  'played',
]

export const WRITE_OPERATIONS = ['add', 'status', 'rate', 'favorite', 'fields', 'remove']

const NUMERIC_FIELDS = ['platform', 'hours', 'minutes']
const PENDING_STATUSES = ['pending', 'done', 'rejected', 'failed', 'expired']

function optionalNumber(value) {
  if (value === '' || value === null || value === undefined) return null
  const number = Number(value)
  return Number.isFinite(number) ? number : undefined
}

export function writeFields(operation, form = {}) {
  if (operation === 'add' || operation === 'status') return { status: form.status }
  if (operation === 'rate') {
    const value = form.rating
    return { rating: value === '' || value === null || value === undefined ? null : Number(value) }
  }
  if (operation === 'favorite') return { favorite: Boolean(form.favorite) }
  if (operation === 'fields') {
    const out = {}
    if ('review' in form) out.review = form.review == null ? '' : String(form.review)
    if ('reviewSpoilers' in form) out.reviewSpoilers = Boolean(form.reviewSpoilers)
    if ('startDate' in form) out.startDate = form.startDate == null ? '' : String(form.startDate)
    if ('finishDate' in form)
      out.finishDate = form.finishDate == null ? '' : String(form.finishDate)
    for (const key of NUMERIC_FIELDS) {
      if (!(key in form)) continue
      const parsed = optionalNumber(form[key])
      if (parsed !== undefined) out[key] = parsed
    }
    return out
  }
  return {}
}

export function pendingText(t, item) {
  const operation = item?.operation || ''
  const label = t(`writes.op_${operation}`)
  const game = item?.game ?? {}
  const title = game.title || game.slug || ''
  const params = item?.params ?? {}
  let detail = ''
  if (operation === 'add' || operation === 'status') {
    detail = params.status ? t(`status.${params.status}`) : ''
  } else if (operation === 'rate') {
    detail =
      params.rating === null || params.rating === undefined
        ? t('writes.unrated')
        : String(params.rating)
  } else if (operation === 'favorite') {
    detail = params.favorite ? t('writes.value_on') : t('writes.value_off')
  } else if (operation === 'fields') {
    const count = Object.keys(params).length
    detail = count ? t('writes.fields_count', { count }) : ''
  }
  return [label, title, detail].filter(Boolean).join(' · ')
}

export function pendingStatusKey(status) {
  return PENDING_STATUSES.includes(status)
    ? `settings.pending_status_${status}`
    : 'settings.pending_status_pending'
}
