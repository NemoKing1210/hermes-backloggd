/** Flatten a nested catalog into dotted keys. */
export function flatten(catalog, prefix = '', out = new Map()) {
  for (const [key, value] of Object.entries(catalog ?? {})) {
    const full = prefix ? `${prefix}.${key}` : key
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      flatten(value, full, out)
    } else {
      out.set(full, value)
    }
  }
  return out
}

function placeholders(value) {
  return new Set([...String(value).matchAll(/\{(\w+)\}/g)].map((match) => match[1]))
}

function sameSet(a, b) {
  if (a.size !== b.size) return false
  for (const item of a) if (!b.has(item)) return false
  return true
}

export function compareLocales(catalogs) {
  const base = flatten(catalogs.en)
  const missing = {}
  const extra = {}
  const placeholderMismatch = []

  for (const [locale, catalog] of Object.entries(catalogs)) {
    if (locale === 'en') continue
    const flat = flatten(catalog)
    const absent = [...base.keys()].filter((key) => !flat.has(key)).sort()
    const surplus = [...flat.keys()].filter((key) => !base.has(key)).sort()
    if (absent.length) missing[locale] = absent
    if (surplus.length) extra[locale] = surplus
    for (const [key, value] of flat) {
      if (!base.has(key)) continue
      const expected = placeholders(base.get(key))
      const actual = placeholders(value)
      if (!sameSet(expected, actual)) {
        placeholderMismatch.push({
          locale,
          key,
          expected: [...expected].sort(),
          actual: [...actual].sort(),
        })
      }
    }
  }

  return { missing, extra, placeholderMismatch }
}
