import { BLOCK_DETAIL_KEYS } from './options.js'

export const BLOCKS = [
  'backloggd',
  'screenshots',
  'metacritic',
  'hltb',
  'steam',
  'similar',
  'series',
  'personal',
]

export function visibleBlocks(config) {
  const toggles = config?.blocks ?? {}
  return BLOCKS.filter((id) => toggles[id] !== false)
}

export function blockDetails(config) {
  const stored = config?.blocks?.details ?? {}
  return Object.fromEntries(BLOCK_DETAIL_KEYS.map((key) => [key, stored[key] !== false]))
}

/**
 * Which optional queries a page should run. The Backloggd metadata block is
 * shown by ``blocks.backloggd``; ``blocks.metacritic`` only controls the extra
 * critic row inside it, so it must not gate the fetch.
 */
export function queryBlocks(blocks) {
  return {
    meta: blocks.includes('backloggd'),
    hltb: blocks.includes('hltb'),
    steam: blocks.includes('steam'),
    similar: blocks.includes('similar'),
  }
}

/** Rating histogram rows from the backend's ``{stars, count}`` shape. */
export function distributionBars(meta) {
  const rows = Array.isArray(meta?.distribution) ? meta.distribution : []
  const declared = Number(meta?.rating_count)
  const total =
    Number.isFinite(declared) && declared > 0
      ? declared
      : rows.reduce((sum, row) => sum + (Number(row?.count ?? row?.value) || 0), 0)
  return rows.map((row) => {
    const count = Number(row?.count ?? row?.value ?? 0) || 0
    const given = Number(row?.share ?? row?.percent)
    const share = Number.isFinite(given) ? given : total > 0 ? Math.round((count / total) * 100) : 0
    return { label: Number(row?.stars ?? row?.rating ?? row?.score ?? 0), count, share }
  })
}

export function similarGroups(items) {
  const fresh = []
  const played = []
  for (const item of items ?? []) {
    if (item.played) played.push(item)
    else fresh.push(item)
  }
  return { fresh, played }
}

const SIGNALS = ['series', 'title', 'tags', 'genres']

/**
 * Localized chips for the `signals` object `similar.score_pair` returns, e.g.
 * `{ series: true, title: 0.8, tags: 0.5, genres: 0 }`. Numeric signals become
 * a percentage; boolean ones become a plain label; zero/absent ones drop out.
 */
export function signalChips(signals, t) {
  if (!signals || typeof signals !== 'object' || Array.isArray(signals)) return []
  const chips = []
  for (const key of SIGNALS) {
    const value = signals[key]
    if (value === false || value === null || value === undefined) continue
    const label = t(`similar.signal_${key}`)
    if (typeof value === 'number') {
      if (!Number.isFinite(value) || value <= 0) continue
      chips.push(`${label} ${Math.round(value * 100)}%`)
    } else {
      chips.push(label)
    }
  }
  return chips
}

export function confidenceLabel(match) {
  const value = Number(match)
  if (!Number.isFinite(value)) return 'low'
  if (value >= 0.8) return 'high'
  if (value >= 0.5) return 'medium'
  return 'low'
}

function money(amount, currency, locale) {
  if (!currency) return String(amount)
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      currencyDisplay: 'narrowSymbol',
    }).format(amount)
  } catch {
    return String(amount)
  }
}

export function priceParts(steam, locale = 'en-US') {
  if (!steam || steam.price === null || steam.price === undefined) {
    return { native: null, converted: null }
  }
  return {
    native: money(steam.price, steam.currency, locale),
    converted: steam.fx ? money(steam.fx.amount, steam.fx.currency, locale) : null,
  }
}
