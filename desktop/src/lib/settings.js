export {
  AUTO_SYNC,
  BLOCK_KEYS,
  CURRENCIES,
  PAGE_SIZES,
  PRESET_IDS,
  SORT_IDS,
  STORE_REGIONS,
  SUGGEST_SOURCES,
} from './options.js'

const PRESETS = {
  default: { cardWidth: 160, gap: 12, cardRadius: 8, coverRadius: 4, pageSize: 48 },
  compact: { cardWidth: 120, gap: 8, cardRadius: 6, coverRadius: 3, pageSize: 72 },
  large: { cardWidth: 220, gap: 16, cardRadius: 10, coverRadius: 6, pageSize: 36 },
  quiet: { cardWidth: 150, gap: 10, cardRadius: 6, coverRadius: 4, pageSize: 48 },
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

/** Deep-merge a config patch; arrays replace the stored value wholesale. */
export function mergeDeep(base, patch) {
  if (Array.isArray(patch)) return [...patch]
  const result = base && typeof base === 'object' && !Array.isArray(base) ? { ...base } : {}
  for (const [key, value] of Object.entries(patch ?? {})) {
    result[key] =
      value && typeof value === 'object' && !Array.isArray(value)
        ? mergeDeep(result[key], value)
        : value
  }
  return result
}
