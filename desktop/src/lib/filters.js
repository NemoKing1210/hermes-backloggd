export const SORTS = [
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

export const PAGE_SIZES = [24, 36, 48, 72, 96]

export const SECTIONS = [
  'all',
  'playing',
  'completed',
  'backlog',
  'wishlist',
  'retired',
  'shelved',
  'abandoned',
  'played_only',
  'favorites',
]

export const NO_RATING = -1

export function sortOptions() {
  return SORTS.map((value) => ({ value, labelKey: `sort.${value}` }))
}

export function nextSort(mode) {
  const index = SORTS.indexOf(mode)
  return SORTS[(index + 1) % SORTS.length]
}

export function filterChips(filters, t) {
  const chips = []
  if (filters.section && filters.section !== 'all') {
    chips.push({ key: 'section', label: t(`sections.${filters.section}`) })
  }
  if (filters.rating !== null && filters.rating !== undefined) {
    const label =
      filters.rating === NO_RATING
        ? t('filters.no_rating')
        : `${t('filters.rating')} ${filters.rating}/10`
    chips.push({ key: 'rating', label })
  }
  if (filters.favorites) chips.push({ key: 'favorites', label: t('filters.favorites') })
  if (filters.q) chips.push({ key: 'q', label: `“${filters.q}”` })
  return chips
}

export function pageLabel(offset, limit, total) {
  if (!total) return { from: 0, to: 0, total: 0 }
  const size = Number.isFinite(limit) && limit > 0 ? limit : 48
  const start = Number.isFinite(offset) && offset > 0 ? offset : 0
  const from = Math.min(start + 1, total)
  return { from, to: Math.min(start + size, total), total }
}

/** Section rows from `/overview`, in the backend's order, minus empties. */
export function sectionCounts(overview) {
  const counts = new Map((overview?.sections ?? []).map((item) => [item.id, item.count]))
  return SECTIONS.filter((id) => id !== 'played_only').map((id) => ({
    id,
    count: counts.get(id) ?? 0,
  }))
}

export function clearFilters(filters) {
  return { ...filters, section: 'all', rating: null, favorites: false, q: '', offset: 0 }
}
