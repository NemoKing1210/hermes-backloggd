export const BLOCKS = [
  'backloggd',
  'screenshots',
  'metacritic',
  'hltb',
  'steam',
  'similar',
  'series',
]

export function visibleBlocks(config) {
  const toggles = config?.blocks ?? {}
  return BLOCKS.filter((id) => toggles[id] !== false)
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
