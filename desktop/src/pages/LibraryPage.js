import { usePluginI18n, useQuery } from '@hermes/plugin-sdk'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { getApi } from '../api.js'
import { EmptyLibrary } from '../components/EmptyLibrary.js'
import { ErrorView } from '../components/ErrorView.js'
import { FilterSidebar } from '../components/FilterSidebar.js'
import { GameCard, GameCardSkeleton } from '../components/GameCard.js'
import { GameRow } from '../components/GameRow.js'
import { Pagination } from '../components/Pagination.js'
import { Toolbar } from '../components/Toolbar.js'
import { ID } from '../const.js'
import { cardFlags } from '../lib/cards.js'
import { orderedSections } from '../lib/filters.js'
import { defaultFilters, loadPrefs, savePrefs } from '../lib/prefs.js'
import { makeT } from '../lib/ui.js'

let scrollMemory = 0

export function LibraryPage({ config, ctx, onOpen, onSearch, query, search }) {
  const t = makeT(usePluginI18n(ID))
  const api = getApi()
  const storage = ctx?.storage

  const scrollRef = useRef(null)

  const [filters, setFilters] = useState(() => ({
    ...defaultFilters(config),
    ...loadPrefs(storage),
  }))

  useEffect(() => {
    setFilters((current) => {
      if (current.q === query) return current
      scrollMemory = 0
      return { ...current, q: query ?? '', offset: 0 }
    })
  }, [query])

  const update = useCallback((patch) => {
    scrollMemory = 0
    setFilters((current) => {
      const next = { ...current, ...patch }
      if (!('offset' in patch)) next.offset = 0
      return next
    })
  }, [])

  useEffect(() => {
    savePrefs(storage, filters)
  }, [filters, storage])

  const overview = useQuery({
    queryKey: [ID, 'overview'],
    queryFn: () => api.overview(),
    staleTime: 30_000,
  })

  // A section hidden by config — or emptied by `hideEmptySections` — must not
  // leave the library stranded on an invisible filter once counts arrive.
  useEffect(() => {
    const sections = overview.data?.sections
    if (!sections) return
    const counts = new Map(sections.map((item) => [item.id, item.count]))
    if (!orderedSections(config, counts).includes(filters.section)) {
      update({ section: 'all' })
    }
  }, [config, filters.section, overview.data, update])

  const games = useQuery({
    queryKey: [ID, 'games', filters],
    queryFn: () =>
      api.games({
        section: filters.section,
        rating: filters.rating,
        favorites: filters.favorites || undefined,
        q: filters.q || undefined,
        sort: filters.sort,
        offset: filters.offset,
        limit: filters.limit,
        seed: filters.seed,
      }),
    staleTime: 30_000,
  })

  const items = games.data?.items ?? []

  // Reopening the library after a game should land where it was left; a new
  // result set (filter, page, search) starts at the top.
  useLayoutEffect(() => {
    const node = scrollRef.current
    if (node) node.scrollTop = scrollMemory
  }, [items.length])
  const slugs = useMemo(() => items.map((game) => game.slug), [items])
  const flags = cardFlags(config)
  const meta = useQuery({
    queryKey: [ID, 'meta', slugs.join(',')],
    queryFn: () => api.meta(slugs),
    enabled: flags.community && slugs.length > 0,
    staleTime: 10 * 60_000,
  })

  const clear = () => update({ section: 'all', rating: null, favorites: false, q: '', offset: 0 })

  if (games.error) {
    return jsx('div', {
      className: 'hg-scroll hg-content',
      children: jsx(ErrorView, { error: games.error, onRetry: () => games.refetch?.(), t }),
    })
  }

  const total = games.data?.total ?? 0
  const libraryTotal = overview.data?.total ?? 0
  const loading = games.isPending
  const appearance = config?.appearance ?? {}
  const cardWidth = Number(appearance.cardWidth ?? 160)
  const gap = Number(appearance.gap ?? 12)
  const cardRadius = Number(appearance.cardRadius ?? 8)
  const coverRadius = Number(appearance.coverRadius ?? 4)
  const coverRatio = appearance.coverRatio ?? 'poster'
  const gridStyle = {
    '--hg-card-width': `${cardWidth}px`,
    '--hg-gap': `${gap}px`,
    '--hg-card-radius': `${cardRadius}px`,
    '--hg-cover-radius': `${coverRadius}px`,
  }

  const sidebar = jsx(FilterSidebar, {
    config,
    filters,
    onChange: update,
    sections: overview.data?.sections,
    t,
  })

  return jsxs('div', {
    className: 'hg-library',
    children: [
      jsx('nav', { className: 'hg-rail', 'aria-label': t('a11y.filters'), children: sidebar }),
      jsxs('div', {
        className: 'hg-library__main',
        children: [
          jsx(Toolbar, {
            filters,
            filtersPanel: sidebar,
            libraryTotal,
            onChange: update,
            onSearch,
            search,
            t,
            total,
            view: filters.view,
          }),
          jsx('div', {
            ref: scrollRef,
            className: 'hg-library__scroll',
            onScroll: (event) => {
              scrollMemory = event.currentTarget.scrollTop
            },
            children: body(),
          }),
          total
            ? jsx(Pagination, {
                limit: filters.limit,
                offset: filters.offset,
                onChange: update,
                t,
                total,
              })
            : null,
        ],
      }),
    ],
  })

  function body() {
    if (loading) return skeletons()
    if (!items.length) {
      return jsx(EmptyLibrary, {
        variant: libraryTotal > 0 || filters.q ? 'no-match' : 'empty',
        onClear: clear,
        t,
      })
    }
    if (filters.view === 'list') {
      return jsx('div', {
        className: 'hg-list',
        children: items.map((game) =>
          jsx(GameRow, { flags, game, meta: meta.data, onOpen, t }, game.slug),
        ),
      })
    }
    return jsx('div', {
      className: 'hg-grid',
      style: gridStyle,
      children: items.map((game, index) =>
        jsx(
          GameCard,
          { flags, game, meta: meta.data, onOpen, priority: index < 8, ratio: coverRatio, t },
          game.slug,
        ),
      ),
    })
  }

  function skeletons() {
    return jsx('div', {
      'aria-label': t('a11y.loading'),
      className: 'hg-grid',
      style: gridStyle,
      children: Array.from({ length: 12 }, (_, index) => jsx(GameCardSkeleton, {}, index)),
    })
  }
}
