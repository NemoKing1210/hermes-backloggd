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

export function formatHours(hours, locale = 'en') {
  if (hours === null || hours === undefined || Number.isNaN(Number(hours))) return '—'
  const value = Number(hours)
  const formatted = Number.isInteger(value) ? String(value) : value.toFixed(1)
  return `${new Intl.NumberFormat(locale).format(Number(formatted))} h`
}

function round(value) {
  return Math.round(value * 10) / 10
}
