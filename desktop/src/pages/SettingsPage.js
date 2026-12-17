import { usePluginI18n, useI18n, useQuery, queryClient } from '@hermes/plugin-sdk'
import { useCallback, useEffect, useRef, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { getApi } from '../api.js'
import { ErrorView } from '../components/ErrorView.js'
import { SettingsSkeleton } from '../components/skeletons.js'
import { ID } from '../const.js'
import { isRtlLocale } from '../i18n.js'
import { mergeDeep } from '../lib/settings.js'
import { makeT } from '../lib/ui.js'
import { $config } from '../state.js'
import { SETTINGS_SECTIONS } from '../lib/options.js'
import { AccountSection } from './settings/AccountSection.js'
import { AboutSection } from './settings/AboutSection.js'
import { DataSection } from './settings/DataSection.js'
import { GamePageSection } from './settings/GamePageSection.js'
import { LibrarySection } from './settings/LibrarySection.js'
import { NotificationsSection } from './settings/NotificationsSection.js'
import { PricesSection } from './settings/PricesSection.js'
import { ProfileSection } from './settings/ProfileSection.js'
import { StatsSection } from './settings/StatsSection.js'

const TITLES = {
  account: 'settings.account',
  profile: 'settings.profile',
  library: 'settings.library',
  game: 'settings.game',
  stats: 'settings.stats',
  prices: 'settings.prices',
  notifications: 'settings.notifications',
  data: 'settings.data',
  about: 'settings.about',
}

export function SettingsPage({ section = 'account', ctx }) {
  const t = makeT(usePluginI18n(ID))
  const { locale } = useI18n()
  const api = getApi()
  const config = useQuery({ queryKey: [ID, 'config'], queryFn: () => api.config() })
  const pending = useRef({})
  const timer = useRef(null)
  const [status, setStatus] = useState('idle')

  const flush = useCallback(async () => {
    const patch = pending.current
    pending.current = {}
    if (!Object.keys(patch).length) return
    try {
      const updated = await api.saveConfig(patch)
      if (!Object.keys(pending.current).length) {
        queryClient.setQueryData?.([ID, 'config'], updated)
      }
      setStatus('saved')
    } catch {
      queryClient.invalidateQueries?.({ queryKey: [ID, 'config'] })
      setStatus('error')
    }
  }, [api])

  const save = useCallback(
    (patch) => {
      pending.current = mergeDeep(pending.current, patch)
      queryClient.setQueryData?.([ID, 'config'], (current) => mergeDeep(current ?? {}, patch))
      setStatus('saving')
      clearTimeout(timer.current)
      timer.current = setTimeout(flush, 400)
    },
    [flush],
  )

  useEffect(() => {
    if (config.data) $config.set(config.data)
  }, [config.data])

  useEffect(() => {
    return () => {
      clearTimeout(timer.current)
      if (Object.keys(pending.current).length) flush()
    }
  }, [flush])

  if (config.error) {
    return jsx(ErrorView, { error: config.error, onRetry: () => config.refetch?.(), t })
  }

  return jsxs('div', {
    className: 'hg-settings',
    dir: isRtlLocale(locale) ? 'rtl' : 'ltr',
    children: [
      status !== 'idle'
        ? jsx('div', {
            role: 'status',
            'aria-live': 'polite',
            className: `hg-settings__status${status === 'error' ? ' hg-settings__error' : ''}`,
            children:
              status === 'error'
                ? t('settings.save_failed')
                : status === 'saving'
                  ? t('settings.saving')
                  : t('settings.saved'),
          })
        : null,
      body(),
    ],
  })

  function body() {
    if (config.isPending) {
      return jsx(SettingsSkeleton, { t })
    }
    const shared = { api, config: config.data, save, t, ctx }
    if (section === 'profile') return jsx(ProfileSection, shared)
    if (section === 'library') return jsx(LibrarySection, shared)
    if (section === 'game') return jsx(GamePageSection, shared)
    if (section === 'stats') return jsx(StatsSection, shared)
    if (section === 'prices') return jsx(PricesSection, shared)
    if (section === 'notifications') return jsx(NotificationsSection, shared)
    if (section === 'data') return jsx(DataSection, shared)
    if (section === 'about') return jsx(AboutSection, { api, t })
    return jsx(AccountSection, shared)
  }
}

/** The `ctx.registerSettingsPage` payload with one sub-page per section. */
export function settingsPage(ctx, pick) {
  return {
    id: 'settings',
    title: pick('settings.title', 'Backloggd'),
    icon: 'game',
    order: 41,
    render: () => jsx(SettingsPage, { section: 'account', ctx }),
    children: SETTINGS_SECTIONS.map((id) => ({
      id,
      title: pick(TITLES[id], id),
      render: () => jsx(SettingsPage, { section: id, ctx }),
    })),
  }
}
