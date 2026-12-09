import { STATS_CARD_IDS } from './options.js'

export function visibleStatCards(config) {
  const hidden = new Set(config?.stats?.hidden ?? [])
  return STATS_CARD_IDS.filter((id) => !hidden.has(id))
}

function clamp(value, lo, hi, fallback) {
  const number = Number(value)
  if (!Number.isFinite(number)) return fallback
  return Math.max(lo, Math.min(hi, Math.round(number)))
}

export function statLimits(config) {
  const stats = config?.stats ?? {}
  return {
    top: clamp(stats.topCount, 1, 10, 6),
    genres: clamp(stats.genreCount, 1, 24, 12),
    years: clamp(stats.yearCount, 1, 24, 12),
    series: clamp(stats.seriesCount, 1, 24, 12),
  }
}
