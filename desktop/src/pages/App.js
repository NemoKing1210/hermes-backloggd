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
  ScrollArea,
  SearchField,
  SegmentedControl,
  Skeleton,
  host,
  pluginSettingsHref,
  queryClient,
  useI18n,
  usePluginI18n,
  useQuery,
} from '@hermes/plugin-sdk'
import { useCallback, useEffect, useRef, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { getApi } from '../api.js'
import { PlayDialog } from '../components/PlayDialog.js'
import { SyncBanner } from '../components/SyncBanner.js'
import { ID } from '../const.js'
import { nextOnboardingStep } from '../lib/onboarding.js'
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

export function App({ ctx }) {
  const t = makeT(usePluginI18n(ID))
  const { locale } = useI18n()
  const api = getApi()

  const [tab, setTab] = useState('library')
  const [search, setSearch] = useState('')
  const [debounced, setDebounced] = useState('')
  const [forceConnect, setForceConnect] = useState(false)
  const [openGame, setOpenGame] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [sync, setSync] = useState(null)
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
    const id = setTimeout(() => setDebounced(search.trim()), 250)
    return () => clearTimeout(id)
  }, [search])

  const refresh = useCallback(async () => {
    await Promise.all([health.refetch?.(), config.refetch?.()])
    await queryClient.invalidateQueries?.({ queryKey: [ID] })
  }, [health, config])

  const suggestions = useQuery({
    queryKey: [ID, 'play'],
    queryFn: () => api.suggest({ limit: 8 }),
    enabled: playing,
    staleTime: 0,
  })

  const hasLibrary = Boolean(health.data?.has_library)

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
    const stop = ctx.setInterval(tick, 3000)
    return () => {
      alive = false
      stop?.()
    }
  }, [api, ctx, hasLibrary])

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
    return jsxs('div', {
      style: { display: 'grid', gap: '10px', padding: '32px', maxWidth: '720px' },
      children: [
        jsx(Skeleton, { style: { height: '28px', width: '220px' } }),
        jsx(Skeleton, { style: { height: '120px' } }),
        jsx(Skeleton, { style: { height: '120px' } }),
      ],
    })
  }

  if (health.error || config.error) {
    return jsxs('div', {
      style: { padding: '32px' },
      children: [
        jsx(ErrorState, {
          title: t('app.error_title'),
          description: String((health.error || config.error)?.message ?? ''),
        }),
        jsx(Button, { onClick: refresh, children: t('app.retry') }),
      ],
    })
  }

  const configured = Boolean(config.data?.account?.username)
  const step = nextOnboardingStep({ configured, hasLibrary })

  if (forceConnect || step !== 'ready') {
    return jsx(Onboarding, {
      ctx,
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
    } finally {
      refresh()
    }
  }

  return jsxs('div', {
    style: { display: 'grid', gridTemplateRows: 'auto auto 1fr', height: '100%', minHeight: 0 },
    children: [
      header(),
      jsx('div', { style: { padding: '0 20px 8px' }, children: banner() }),
      jsx(ScrollArea, { style: { minHeight: 0 }, children: content() }),
      playing
        ? jsx(PlayDialog, {
            error: suggestions.error,
            items: suggestions.data?.items,
            loading: suggestions.isPending,
            onAnother: () => suggestions.refetch?.(),
            onClose: () => setPlaying(false),
            onOpen: (item) => {
              setPlaying(false)
              setOpenGame(item)
            },
            t,
          })
        : null,
    ],
  })

  function header() {
    return jsxs('header', {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        flexWrap: 'wrap',
        padding: '16px 20px 12px',
      },
      children: [
        jsx(Codicon, { name: 'game' }),
        jsx('h1', {
          style: { fontSize: '16px', fontWeight: 600, margin: 0 },
          children: t('app.title'),
        }),
        jsx(Badge, { variant: 'secondary', children: config.data?.account?.username }),
        jsx('span', {
          style: { color: 'var(--muted-foreground)', fontSize: '12px' },
          children: t('app.games_total', { count: health.data?.games ?? 0 }),
        }),
        jsx('div', { style: { flex: 1 } }),
        jsx(SearchField, {
          placeholder: t('app.search'),
          value: search,
          onChange: setSearch,
          onClear: () => setSearch(''),
          'aria-label': t('app.search'),
        }),
        jsx(SegmentedControl, {
          value: tab,
          onChange: setTab,
          options: TABS.map((item) => ({ id: item.id, label: t(item.labelKey) })),
        }),
        jsx(Button, {
          variant: 'secondary',
          size: 'sm',
          onClick: () => setPlaying(true),
          children: t('app.what_to_play'),
        }),
        jsx(DropdownMenu, {
          children: [
            jsx(DropdownMenuTrigger, {
              asChild: true,
              children: jsx(Button, {
                variant: 'ghost',
                size: 'icon-sm',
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

  function banner() {
    return jsx(SyncBanner, {
      t,
      stale,
      syncedAt,
      running: Boolean(sync?.running),
      phase: sync?.phase ?? null,
      onRefresh: syncNow,
      onCancel: () => api.cancelSync().catch(() => {}),
    })
  }

  function content() {
    if (openGame) {
      return jsx(GamePage, {
        config: config.data,
        ctx,
        game: openGame,
        locale,
        onBack: () => setOpenGame(null),
        onOpenGame: setOpenGame,
      })
    }
    if (tab === 'stats') {
      return jsx(StatsPage, { onOpenGame: setOpenGame })
    }
    return jsx(LibraryPage, {
      config: config.data,
      ctx,
      onOpen: setOpenGame,
      query: debounced,
    })
  }
}
