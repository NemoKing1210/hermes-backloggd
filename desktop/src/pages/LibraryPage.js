import { Button, Codicon, SearchField, usePluginI18n, useQuery } from '@hermes/plugin-sdk'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { getApi } from '../api.js'
import { ID } from '../const.js'
import { defaultFilters, loadPrefs, savePrefs } from '../lib/prefs.js'
import { makeT } from '../lib/ui.js'
import { EmptyLibrary } from '../components/EmptyLibrary.js'
import { ErrorView } from '../components/ErrorView.js'
import { FilterSidebar } from '../components/FilterSidebar.js'
import { GameCard, GameCardSkeleton } from '../components/GameCard.js'
import { GameRow } from '../components/GameRow.js'
import { Pagination } from '../components/Pagination.js'
import { Toolbar } from '../components/Toolbar.js'

export function LibraryPage({ config, ctx, onOpen, onSearch, query, search }) {
  const t = makeT(usePluginI18n(ID))
  const api = getApi()
  const storage = ctx?.storage

  const [filters, setFilters] = useState(() => ({
    ...defaultFilters(config),
    ...loadPrefs(storage),
  }))
  const [drawer, setDrawer] = useState(false)
  const [narrow, setNarrow] = useState(false)

  useEffect(() => {
    const onResize = () => setNarrow(typeof window !== 'undefined' && window.innerWidth < 900)
    onResize()
    if (typeof window === 'undefined') return undefined
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    setFilters((current) =>
      current.q === query ? current : { ...current, q: query ?? '', offset: 0 },
    )
  }, [query])

  const update = useCallback((patch) => {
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
  const slugs = useMemo(() => items.map((game) => game.slug), [items])
  const meta = useQuery({
    queryKey: [ID, 'meta', slugs.join(',')],
    queryFn: () => api.meta(slugs),
    enabled: slugs.length > 0,
    staleTime: 10 * 60_000,
  })

  const clear = () => update({ section: 'all', rating: null, favorites: false, q: '', offset: 0 })

  if (games.error) {
    return jsx(ErrorView, { error: games.error, onRetry: () => games.refetch?.(), t })
  }

  const total = games.data?.total ?? 0
  const libraryTotal = overview.data?.total ?? 0
  const loading = games.isPending
  const cardWidth = Number(config?.appearance?.cardWidth ?? 150)

  const sidebar = jsx(FilterSidebar, {
    filters,
    onChange: update,
    sections: overview.data?.sections,
    t,
  })

  return jsxs('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: narrow ? '1fr' : '200px 1fr',
      gap: '20px',
      minHeight: 0,
      padding: '0 20px 24px',
    },
    children: [
      narrow ? null : sidebar,
      jsxs('div', {
        style: { minWidth: 0 },
        children: [
          jsxs('div', {
            style: { padding: '8px 0' },
            children: jsx(SearchField, {
              placeholder: t('app.search'),
              value: search,
              onChange: onSearch,
              onClear: () => onSearch(''),
              'aria-label': t('app.search'),
            }),
          }),
          jsx(Toolbar, {
            filters,
            onChange: update,
            onOpenFilters: () => setDrawer((open) => !open),
            onViewChange: (view) => update({ view }),
            t,
            total,
            view: filters.view,
          }),
          narrow && drawer
            ? jsxs('div', {
                style: {
                  border: '1px solid var(--ui-stroke-secondary)',
                  borderRadius: '6px',
                  padding: '10px',
                  marginBottom: '10px',
                  position: 'relative',
                },
                children: [
                  jsx(Button, {
                    variant: 'ghost',
                    size: 'icon-xs',
                    'aria-label': t('filters.clear'),
                    onClick: () => setDrawer(false),
                    style: { position: 'absolute', top: '6px', right: '6px' },
                    children: jsx(Codicon, { name: 'close' }),
                  }),
                  sidebar,
                ],
              })
            : null,
          body(),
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
    if (loading) return skeletons(cardWidth)
    if (!items.length) {
      return jsx(EmptyLibrary, {
        variant: libraryTotal > 0 || filters.q ? 'no-match' : 'empty',
        onClear: clear,
        t,
      })
    }
    if (filters.view === 'list') {
      return jsx('div', {
        style: { display: 'grid', gap: '2px' },
        children: items.map((game) =>
          jsx(GameRow, { game, meta: meta.data, onOpen, t }, game.slug),
        ),
      })
    }
    return jsx('div', {
      style: {
        display: 'grid',
        gap: '12px',
        gridTemplateColumns: `repeat(auto-fill, minmax(${cardWidth}px, 1fr))`,
      },
      children: items.map((game) => jsx(GameCard, { game, meta: meta.data, onOpen, t }, game.slug)),
    })
  }

  function skeletons(width) {
    return jsx('div', {
      'aria-label': t('a11y.loading'),
      style: {
        display: 'grid',
        gap: '12px',
        gridTemplateColumns: `repeat(auto-fill, minmax(${width}px, 1fr))`,
      },
      children: Array.from({ length: 12 }, (_, index) => jsx(GameCardSkeleton, {}, index)),
    })
  }
}
