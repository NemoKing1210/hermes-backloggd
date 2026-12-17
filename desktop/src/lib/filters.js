import { PAGE_SIZES, SECTIONS, SORT_IDS } from './options.js'

export { PAGE_SIZES, SECTIONS }

export const SORTS = SORT_IDS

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

/** Aggregate counts and the average score from `/overview` for the rail card. */
export function collectionSummary(overview) {
  const counts = new Map(
    (overview?.sections ?? []).map((item) => [item.id, Number(item.count) || 0]),
  )
  let rated = 0
  let total = 0
  for (const item of overview?.rating_histogram ?? []) {
    if (item.rating === 'unrated') continue
    const rating = Number(item.rating)
    const count = Number(item.count) || 0
    if (!Number.isFinite(rating) || rating <= 0 || count <= 0) continue
    rated += count
    total += rating * count
  }
  return {
    total: Number(overview?.total) || 0,
    playing: counts.get('playing') ?? 0,
    completed: counts.get('completed') ?? 0,
    favorites: counts.get('favorites') ?? 0,
    average: rated ? Math.round((total / rated) * 10) / 10 : 0,
  }
}

/** The overview row replaces the grid only while browsing the whole shelf. */
export function spotlightVisible(filters) {
  return (
    (filters?.view ?? 'grid') === 'grid' &&
    (!filters?.section || filters.section === 'all') &&
    (filters?.rating === null || filters?.rating === undefined) &&
    !filters?.favorites &&
    !filters?.q &&
    !filters?.offset
  )
}

export function sectionOrder(config) {
  const order = config?.appearance?.sections?.order ?? []
  const rest = SECTIONS.filter((id) => id !== 'all')
  const ranked = [
    ...order.filter((id) => rest.includes(id)),
    ...rest.filter((id) => !order.includes(id)),
  ]
  return [...new Set(ranked)]
}

export function orderedSections(config, counts) {
  const hidden = new Set(config?.appearance?.sections?.hidden ?? [])
  let ids = ['all', ...sectionOrder(config).filter((id) => !hidden.has(id))]
  if (config?.appearance?.hideEmptySections && counts && counts.size) {
    ids = ids.filter((id) => id === 'all' || counts.get(id) !== 0)
  }
  return ids
}
