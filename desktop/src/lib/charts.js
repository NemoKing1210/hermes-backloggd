export function donutSegments(partition) {
  const items = (partition ?? []).filter((item) => Number(item.count) > 0)
  const total = items.reduce((sum, item) => sum + Number(item.count), 0)
  if (!total) return []
  let offset = 0
  return items.map((item) => {
    const pct = round((Number(item.count) / total) * 100)
    const segment = { id: item.id, count: Number(item.count), pct, offset }
    offset = round(offset + pct)
    return segment
  })
}

export function barScale(values) {
  const numbers = (values ?? []).map((value) => Number(value) || 0)
  const max = Math.max(1, ...numbers)
  return { max, bars: numbers.map((value) => value / max) }
}

/** Integer percentage of a whole; zero when the whole is empty. */
export function sharePercent(value, total) {
  const part = Number(value) || 0
  const whole = Number(total) || 0
  if (whole <= 0) return 0
  return Math.round((part / whole) * 100)
}

/** SVG points for a compact sparkline; `null` when there is nothing to draw. */
export function sparklinePoints(values, width = 120, height = 32, pad = 3) {
  const numbers = (values ?? []).map((value) => Number(value) || 0)
  if (numbers.length < 2) return null
  const min = Math.min(...numbers)
  const max = Math.max(...numbers)
  const span = max - min || 1
  const step = (width - pad * 2) / (numbers.length - 1)
  const points = numbers.map((value, index) => [
    round2(pad + index * step),
    round2(height - pad - ((value - min) / span) * (height - pad * 2)),
  ])
  const line = points.map(([x, y]) => `${x},${y}`).join(' ')
  const area = `${pad},${height - pad} ${line} ${width - pad},${height - pad}`
  return { line, area, points, last: points[points.length - 1] }
}

export function formatHours(hours, locale = 'en') {
  if (hours === null || hours === undefined || Number.isNaN(Number(hours))) return '—'
  const value = Number(hours)
  const formatted = Number.isInteger(value) ? String(value) : value.toFixed(1)
  return `${new Intl.NumberFormat(locale).format(Number(formatted))} h`
}

function round(value) {
  return Math.round(value * 10) / 10
}

function round2(value) {
  return Math.round(value * 100) / 100
}
