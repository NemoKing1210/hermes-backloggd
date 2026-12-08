const PRESETS = {
  default: { cardWidth: 160, gap: 12, pageSize: 48 },
  compact: { cardWidth: 120, gap: 8, pageSize: 72 },
  large: { cardWidth: 220, gap: 16, pageSize: 36 },
  quiet: { cardWidth: 150, gap: 10, pageSize: 48 },
}

export function patchFor(section, value) {
  return { [section]: value }
}

export function isAccountChange(current, next) {
  return (
    String(current ?? '')
      .trim()
      .toLowerCase() !==
    String(next ?? '')
      .trim()
      .toLowerCase()
  )
}

export function presetValues(preset) {
  const values = PRESETS[preset]
  return values ? { ...values } : null
}

export const SECTION_IDS = ['account', 'appearance', 'game', 'prices', 'data', 'about']

export const STORE_REGIONS = [
  'auto',
  'us',
  'gb',
  'de',
  'fr',
  'es',
  'it',
  'pt',
  'br',
  'pl',
  'ru',
  'tr',
  'ua',
  'jp',
  'kr',
  'cn',
  'au',
  'ca',
]

export const CURRENCIES = [
  'USD',
  'EUR',
  'GBP',
  'RUB',
  'UAH',
  'TRY',
  'PLN',
  'BRL',
  'JPY',
  'KRW',
  'CNY',
  'AUD',
  'CAD',
]

export const PRESET_IDS = ['default', 'compact', 'large', 'quiet', 'custom']
export const AUTO_SYNC = ['off', '6h', 'daily', 'weekly']
export const SUGGEST_SOURCES = ['backlog', 'wishlist', 'both']
export const PAGE_SIZES = [24, 36, 48, 72, 96]
export const BLOCK_KEYS = [
  'backloggd',
  'hltb',
  'steam',
  'screenshots',
  'metacritic',
  'similar',
  'series',
  'chatButton',
]
export const SORT_IDS = [
  'played',
  'played_asc',
  'rating',
  'rating_asc',
  'unrated',
  'title',
  'title_desc',
  'status',
  'favorites',
  'series',
  'shuffle',
]
