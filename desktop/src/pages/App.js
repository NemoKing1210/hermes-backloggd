import {
  Badge,
  Button,
  Codicon,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  ErrorState,
  SegmentedControl,
  Tip,
  host,
  pluginSettingsHref,
  queryClient,
  useI18n,
  usePluginI18n,
  useQuery,
} from '@hermes/plugin-sdk'
import { useCallback, useEffect, useRef, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import pluginIcon from '../../assets/plugin-icon.png'
import { getApi } from '../api.js'
import { ErrorBoundary } from '../components/ErrorBoundary.js'
import { PageHeader } from '../components/PageHeader.js'
import { PageSkeleton } from '../components/skeletons.js'
import { PendingWrites } from '../components/PendingWrites.js'
import { PlayDialog } from '../components/PlayDialog.js'
import { SyncBanner } from '../components/SyncBanner.js'
import { ID } from '../const.js'
import { isRtlLocale } from '../i18n.js'
import { focusId, restoreFocus } from '../lib/focus.js'
import { nextOnboardingStep } from '../lib/onboarding.js'
import { loadTab, saveTab } from '../lib/prefs.js'
import { autoSyncDue, syncKey } from '../lib/sync.js'
import { makeT } from '../lib/ui.js'
import { $config, $health } from '../state.js'
import { GamePage } from './GamePage.js'
import { LibraryPage } from './LibraryPage.js'
import { StatsPage } from './StatsPage.js'
import { Onboarding } from './Onboarding.js'

const TABS = [
  { id: 'library', labelKey: 'app.tab_library' },
  { id: 'stats', labelKey: 'app.tab_stats' },
]

export function App({ ctx, initialTab, initialPlaying = false }) {
  const t = makeT(usePluginI18n(ID))
  const { locale } = useI18n()
  const dir = isRtlLocale(locale) ? 'rtl' : 'ltr'
  const api = getApi()

  const [tab, setTab] = useState(() => initialTab ?? loadTab(ctx?.storage))
  const [search, setSearch] = useState('')
  const [debounced, setDebounced] = useState('')
  const [forceConnect, setForceConnect] = useState(false)
  const [openGame, setOpenGame] = useState(null)
  const [playing, setPlaying] = useState(Boolean(initialPlaying))
  const [playExcluded, setPlayExcluded] = useState([])
  const [sync, setSync] = useState(null)
  const pendingFocus = useRef('')
  const cancelFocus = useRef(null)
  const finishedSync = useRef('')
  const autoTried = useRef(false)

  const health = useQuery({
    queryKey: [ID, 'health'],
    queryFn: () => api.health(),
    staleTime: 15_000,
  })
  const config = useQuery({ queryKey: [ID, 'config'], queryFn: () => api.config() })

  useEffect(() => {
    if (health.data) $health.set(health.data)
  }, [health.data])
  useEffect(() => {
    if (config.data) $config.set(config.data)
  }, [config.data])
  useEffect(() => {
    api.setClientLocale(locale).catch(() => {})
  }, [api, locale])
  useEffect(() => {
    saveTab(ctx?.storage, tab)
  }, [ctx, tab])
  useEffect(() => {
    const id = setTimeout(() => setDebounced(search.trim()), 250)
    return () => clearTimeout(id)
  }, [search])

  const openGameFrom = useCallback((game) => {
    cancelFocus.current?.()
    pendingFocus.current = focusId(document.activeElement)
    setOpenGame(game)
  }, [])

  const closeGame = useCallback(() => {
    setOpenGame(null)
    cancelFocus.current?.()
    cancelFocus.current = restoreFocus(document, pendingFocus.current)
  }, [])

  useEffect(() => () => cancelFocus.current?.(), [])

  const refresh = useCallback(async () => {
    await Promise.all([health.refetch?.(), config.refetch?.()])
    await queryClient.invalidateQueries?.({ queryKey: [ID] })
  }, [health, config])

  const suggestLimit = Number(config.data?.suggest?.limit ?? 5)
  const suggestions = useQuery({
    queryKey: [ID, 'play', playExcluded, suggestLimit],
    queryFn: () => api.suggest({ limit: suggestLimit, exclude: playExcluded.join(',') }),
    enabled: playing,
    staleTime: 0,
  })

  const hasLibrary = Boolean(health.data?.has_library)

  const syncRunning = Boolean(sync?.running)
  useEffect(() => {
    if (!hasLibrary || !ctx?.setInterval) return undefined
    let alive = true
    const tick = async () => {
      try {
        const status = await api.syncStatus()
        if (alive) setSync(status)
      } catch {
        // a status poll is a convenience; the next one may succeed
      }
    }
    tick()
    const stop = ctx.setInterval(tick, syncRunning ? 3000 : 15000)
    return () => {
      alive = false
      stop?.()
    }
  }, [api, ctx, hasLibrary, syncRunning])

  useEffect(() => {
    const key = syncKey(sync)
    if (!key || key === finishedSync.current) return
    finishedSync.current = key
    refresh()
  }, [sync, refresh])

  useEffect(() => {
    if (autoTried.current || !health.data || !config.data) return
    if (!autoSyncDue(config.data, health.data)) return
    autoTried.current = true
    api.sync().catch(() => {})
  }, [api, config.data, health.data])

  if (health.isPending || config.isPending) {
    return jsx(PageSkeleton, { dir, t })
  }

  if (health.error || config.error) {
    return jsx('div', {
      className: 'hg-page',
      dir,
      children: jsx('div', {
        className: 'hg-scroll hg-content',
        children: jsx(ErrorState, {
          title: t('app.error_title'),
          description: String((health.error || config.error)?.message ?? ''),
          children: jsx(Button, { onClick: refresh, children: t('app.retry') }),
        }),
      }),
    })
  }

  const configured = Boolean(config.data?.account?.username)
  const step = nextOnboardingStep({ configured, hasLibrary })

  if (forceConnect || step !== 'ready') {
    return jsx(Onboarding, {
      ctx,
      dir,
      t,
      step: step === 'ready' ? 'connect' : step,
      username: config.data?.account?.username,
      onDone: async () => {
        setForceConnect(false)
        await refresh()
      },
    })
  }

  const syncedAt = health.data?.synced_at
  const staleHours = Number(config.data?.data?.staleAfterHours ?? 24)
  const stale = !syncedAt || Date.now() - Date.parse(syncedAt) > staleHours * 3_600_000

  const syncNow = async () => {
    try {
      await api.sync()
    } catch (err) {
      host.notify?.({ kind: 'error', message: String(err?.message ?? err) })
    } finally {
      refresh()
    }
  }

  return jsxs('div', {
    className: 'hg-page',
    dir,
    children: [
      openGame ? null : pageHeader(),
      jsx(SyncBanner, {
        locale,
        t,
        stale,
        syncedAt,
        running: Boolean(sync?.running),
        phase: sync?.phase ?? null,
        onRefresh: syncNow,
        onCancel: () => api.cancelSync().catch(() => {}),
      }),
      openGame ? null : jsx(PendingWrites, { api, t, compact: true }),
      jsx('div', {
        className: 'hg-body',
        children: jsx(ErrorBoundary, {
          t,
          key: openGame ? `game:${openGame.id ?? openGame.slug}` : tab,
          onBack: openGame ? closeGame : undefined,
          children: content(),
        }),
      }),
      playing
        ? jsx(PlayDialog, {
            error: suggestions.error,
            items: suggestions.data?.items,
            loading: suggestions.isPending || suggestions.isFetching,
            onAnother: () => {
              const slugs = (suggestions.data?.items ?? []).map((item) => item.slug).filter(Boolean)
              if (slugs.length) setPlayExcluded((current) => [...new Set([...current, ...slugs])])
              else suggestions.refetch?.()
            },
            onClose: () => {
              setPlaying(false)
              setPlayExcluded([])
            },
            onOpen: (item) => {
              setPlaying(false)
              openGameFrom(item)
            },
            t,
          })
        : null,
    ],
  })

  function pageHeader() {
    return jsx(PageHeader, {
      children: [
        jsx('img', {
          alt: '',
          className: 'hg-page-header__icon',
          height: 20,
          src: pluginIcon,
          width: 20,
        }),
        jsx('span', { className: 'hg-page-header__title', children: t('app.title') }),
        config.data?.account?.username
          ? jsx(Badge, {
              className: 'hg-page-header__account',
              variant: 'secondary',
              children: config.data.account.username,
            })
          : null,
        jsx(SegmentedControl, {
          value: tab,
          onChange: setTab,
          options: TABS.map((item) => ({ id: item.id, label: t(item.labelKey) })),
        }),
        jsx('div', { className: 'hg-grow' }),
        jsx(Tip, {
          label: t('app.what_to_play'),
          children: jsx(Button, {
            variant: 'secondary',
            size: 'icon-xs',
            'aria-label': t('app.what_to_play'),
            onClick: () => {
              setPlayExcluded([])
              setPlaying(true)
            },
            children: jsx(Codicon, { name: 'play' }),
          }),
        }),
        jsxs(DropdownMenu, {
          children: [
            jsx(DropdownMenuTrigger, {
              asChild: true,
              children: jsx(Button, {
                variant: 'ghost',
                size: 'icon-xs',
                'aria-label': t('app.more'),
                children: jsx(Codicon, { name: 'ellipsis' }),
              }),
            }),
            jsxs(DropdownMenuContent, {
              align: 'end',
              children: [
                jsx(DropdownMenuItem, { onSelect: syncNow, children: t('app.menu_sync') }),
                jsx(DropdownMenuItem, { onSelect: refresh, children: t('app.menu_reload') }),
                jsx(DropdownMenuSeparator, {}),
                jsx(DropdownMenuItem, {
                  onSelect: () => host.navigate(pluginSettingsHref(ID)),
                  children: t('app.menu_settings'),
                }),
                jsx(DropdownMenuItem, {
                  onSelect: () => setForceConnect(true),
                  children: t('app.menu_change_account'),
                }),
              ],
            }),
          ],
        }),
      ],
    })
  }

  function content() {
    if (openGame) {
      return jsx(GamePage, {
        config: config.data,
        ctx,
        game: openGame,
        locale,
        onBack: closeGame,
        onOpenGame: openGameFrom,
      })
    }
    if (tab === 'stats') {
      return jsx(StatsPage, { config: config.data, onOpenGame: openGameFrom })
    }
    return jsx(LibraryPage, {
      config: config.data,
      ctx,
      onOpen: openGameFrom,
      onSearch: setSearch,
      query: debounced,
      search,
    })
  }
}
