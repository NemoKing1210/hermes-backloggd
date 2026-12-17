import { Button, useI18n, usePluginI18n, useQuery } from '@hermes/plugin-sdk'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { getApi } from '../api.js'
import { Cover } from '../components/Cover.js'
import { EmptyLibrary } from '../components/EmptyLibrary.js'
import { ErrorView } from '../components/ErrorView.js'
import { FilterSidebar } from '../components/FilterSidebar.js'
import { GameCard } from '../components/GameCard.js'
import { GameRow } from '../components/GameRow.js'
import { LibrarySkeleton } from '../components/skeletons.js'
import { Pagination } from '../components/Pagination.js'
import { Toolbar } from '../components/Toolbar.js'
import { ID } from '../const.js'
import { cardFlags } from '../lib/cards.js'
import { collectionSummary, orderedSections, spotlightVisible } from '../lib/filters.js'
import { defaultFilters, loadPrefs, savePrefs } from '../lib/prefs.js'
import { ageText } from '../lib/time.js'
import { makeT } from '../lib/ui.js'

let scrollMemory = 0

export function LibraryPage({ config, ctx, onOpen, onSearch, query, search }) {
  const t = makeT(usePluginI18n(ID))
  const { locale } = useI18n()
  const api = getApi()
  const storage = ctx?.storage

  const scrollRef = useRef(null)

  const [filters, setFilters] = useState(() => ({
    ...defaultFilters(config),
    ...loadPrefs(storage),
    q: query ?? '',
  }))

  useEffect(() => {
    setFilters((current) => {
      if (current.q === query) return current
      scrollMemory = 0
      return { ...current, q: query ?? '', offset: 0 }
    })
  }, [query])

  const update = useCallback(
    (patch) => {
      const keys = Object.keys(patch)
      const viewOnly = keys.length === 1 && keys[0] === 'view'
      if (!viewOnly) scrollMemory = 0
      if ('q' in patch) onSearch?.(patch.q)
      setFilters((current) => {
        const next = { ...current, ...patch }
        if (!('offset' in patch) && !viewOnly) next.offset = 0
        return next
      })
    },
    [onSearch],
  )

  useEffect(() => {
    savePrefs(storage, filters)
  }, [filters, storage])

  const overview = useQuery({
    queryKey: [ID, 'overview'],
    queryFn: () => api.overview(),
    staleTime: 30_000,
  })
  const summary = collectionSummary(overview.data)
  const playing = useQuery({
    queryKey: [ID, 'playing'],
    queryFn: () => api.games({ section: 'playing', sort: 'played', limit: 1 }),
    enabled: summary.playing > 0,
    staleTime: 30_000,
  })
  const playingGame = playing.data?.items?.[0] ?? null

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

  const apiFilters = useMemo(() => {
    const rest = { ...filters }
    delete rest.view
    return rest
  }, [filters])

  const games = useQuery({
    queryKey: [ID, 'games', apiFilters],
    queryFn: () =>
      api.games({
        section: apiFilters.section,
        rating: apiFilters.rating,
        favorites: apiFilters.favorites || undefined,
        q: apiFilters.q || undefined,
        sort: apiFilters.sort,
        offset: apiFilters.offset,
        limit: apiFilters.limit,
        seed: apiFilters.seed,
      }),
    staleTime: 30_000,
  })

  const items = games.data?.items ?? []

  // Reopening the library after a game should land where it was left; a new
  // result set (filter, page, search) starts at the top.
  useLayoutEffect(() => {
    const node = scrollRef.current
    if (node) node.scrollTop = scrollMemory
  }, [items.length, filters.offset, filters.section, filters.q, filters.sort, filters.limit])
  const slugs = useMemo(() => items.map((game) => game.slug), [items])
  const metaSlugs = useMemo(() => {
    const list = [...slugs]
    if (playingGame?.slug && !list.includes(playingGame.slug)) list.push(playingGame.slug)
    return list
  }, [slugs, playingGame?.slug])
  const flags = cardFlags(config)
  const meta = useQuery({
    queryKey: [ID, 'meta', metaSlugs.join(',')],
    queryFn: () => api.meta(metaSlugs),
    enabled: flags.community && metaSlugs.length > 0,
    staleTime: 10 * 60_000,
  })

  const clear = () => {
    onSearch?.('')
    update({ section: 'all', rating: null, favorites: false, q: '', offset: 0 })
  }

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
  const syncedWhen = ageText(overview.data?.synced_at, Date.now(), locale)
  const subtitle = [
    libraryTotal ? t('app.games_total', { count: libraryTotal }) : null,
    summary.favorites > 0 ? t('library.favorites_count', { count: summary.favorites }) : null,
    syncedWhen ? t('library.synced_short', { when: syncedWhen }) : null,
  ]
    .filter(Boolean)
    .join(' · ')
  const favorites = overview.data?.favorites ?? []

  const sidebar = jsx(FilterSidebar, {
    config,
    filters,
    onChange: update,
    sections: overview.data?.sections,
    summary,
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
            onChange: update,
            onSearch,
            search,
            subtitle,
            t,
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
    if (loading) {
      return jsx('div', {
        className: 'hg-library__body',
        children: jsx(LibrarySkeleton, {
          t,
          count: 12,
          view: filters.view,
          style: gridStyle,
          ratio: coverRatio,
        }),
      })
    }
    if (!items.length) {
      return jsx(EmptyLibrary, {
        variant: libraryTotal > 0 || filters.q ? 'no-match' : 'empty',
        onClear: clear,
        t,
      })
    }
    const content =
      filters.view === 'list'
        ? jsx('div', {
            className: 'hg-list',
            children: items.map((game) =>
              jsx(GameRow, { flags, game, meta: meta.data, onOpen, t }, game.slug),
            ),
          })
        : jsx('div', {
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
    const spot = showSpotlight() ? spotlight() : null
    return jsxs('div', {
      className: 'hg-library__body',
      children: [spot, content],
    })
  }

  function showSpotlight() {
    return spotlightVisible(filters) && Boolean(playingGame || favorites.length)
  }

  function spotlight() {
    const showFavorites = favorites.length > 0
    return jsxs('div', {
      className: `hg-spotlight${playingGame && showFavorites ? '' : ' hg-spotlight--single'}`,
      children: [
        playingGame ? nowCard(playingGame) : null,
        showFavorites ? favoritesCard(favorites) : null,
      ],
    })
  }

  function nowCard(game) {
    const community = meta.data?.[game.slug]?.community_rating
    const statusId = game.statuses?.[0] ?? 'playing'
    return jsxs('section', {
      className: 'hg-now',
      children: [
        jsx(Cover, {
          className: 'hg-now__cover',
          fallback: game.title,
          fallbackClassName: 'hg-now__cover',
          alt: game.title,
          priority: true,
          src: game.cover,
        }),
        jsxs('div', {
          className: 'hg-now__body',
          children: [
            jsx('span', { className: 'hg-now__kicker', children: t('library.now_playing') }),
            jsx('h2', {
              className: 'hg-now__title',
              title: game.title,
              children: game.title,
            }),
            jsxs('div', {
              className: 'hg-now__meta',
              children: [
                jsxs('span', {
                  className: 'hg-now__status',
                  children: [
                    jsx('span', {
                      className: `hg-status-dot hg-status-dot--${statusId}`,
                      'aria-hidden': 'true',
                    }),
                    t(`status.${statusId}`),
                  ],
                }),
                game.rating !== null && game.rating !== undefined
                  ? jsx('span', {
                      className: 'hg-now__rating',
                      children: t('library.card_rating', { value: game.rating }),
                    })
                  : null,
                community
                  ? jsx('span', { children: t('library.community', { value: community }) })
                  : null,
              ],
            }),
            jsx(Button, {
              size: 'xs',
              onClick: () => onOpen?.(game),
              children: t('library.open_game'),
            }),
          ],
        }),
      ],
    })
  }

  function favoritesCard(list) {
    const shown = list.slice(0, 4)
    return jsxs('section', {
      className: 'hg-favs',
      children: [
        jsxs('div', {
          className: 'hg-favs__head',
          children: [
            jsx('h2', { className: 'hg-favs__title', children: t('sections.favorites') }),
            jsx('span', {
              className: 'hg-favs__count',
              children: t('library.favorites_count', {
                count: summary.favorites || list.length,
              }),
            }),
          ],
        }),
        jsx('div', {
          className: 'hg-favs__row',
          children: shown.map((game, index) =>
            jsx(
              'button',
              {
                type: 'button',
                className: 'hg-favs__item',
                title: game.title,
                'aria-label': game.title,
                onClick: () => onOpen?.(game),
                children: jsx(Cover, {
                  className: 'hg-favs__cover',
                  fallback: game.title,
                  fallbackClassName: 'hg-favs__cover',
                  alt: game.title,
                  priority: index < 4,
                  src: game.cover,
                }),
              },
              game.slug,
            ),
          ),
        }),
      ],
    })
  }
}
