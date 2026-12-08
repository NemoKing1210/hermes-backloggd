const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

/** How long ago `iso` was, in the user's locale; `''` when unreadable. */
export function ageText(iso, now = Date.now(), locale = 'en') {
  if (!iso) return ''
  const then = Date.parse(iso)
  if (Number.isNaN(then)) return ''
  const elapsed = Math.max(0, now - then)
  const [value, unit] =
    elapsed < HOUR
      ? [Math.round(elapsed / MINUTE), 'minute']
      : elapsed < DAY
        ? [Math.round(elapsed / HOUR), 'hour']
        : [Math.round(elapsed / DAY), 'day']
  return new Intl.RelativeTimeFormat(locale, { numeric: 'auto', style: 'short' }).format(
    -value,
    unit,
  )
}
