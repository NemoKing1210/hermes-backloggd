import { usePluginI18n, useQuery, queryClient } from '@hermes/plugin-sdk'
import { useCallback, useEffect, useRef, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { getApi } from '../api.js'
import { ErrorView } from '../components/ErrorView.js'
import { ID } from '../const.js'
import { makeT } from '../lib/ui.js'
import { SECTION_IDS } from '../lib/settings.js'
import { AccountSection } from './settings/AccountSection.js'
import { AppearanceSection } from './settings/AppearanceSection.js'
import { AboutSection } from './settings/AboutSection.js'
import { DataSection } from './settings/DataSection.js'
import { GamePageSection } from './settings/GamePageSection.js'
import { PricesSection } from './settings/PricesSection.js'

const TITLES = {
  account: 'settings.account',
  appearance: 'settings.appearance',
  game: 'settings.game',
  prices: 'settings.prices',
  data: 'settings.data',
  about: 'settings.about',
}

function mergeDeep(base, patch) {
  const result = { ...base }
  for (const [key, value] of Object.entries(patch)) {
    const previous = result[key]
    result[key] =
      previous && typeof previous === 'object' && value && typeof value === 'object'
        ? mergeDeep(previous, value)
        : value
  }
  return result
}

export function SettingsPage({ section = 'account' }) {
  const t = makeT(usePluginI18n(ID))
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
      queryClient.setQueryData?.([ID, 'config'], updated)
      setStatus('saved')
    } catch {
      setStatus('error')
    }
  }, [api])

  const save = useCallback(
    (patch) => {
      pending.current = mergeDeep(pending.current, patch)
      setStatus('saving')
      clearTimeout(timer.current)
      timer.current = setTimeout(flush, 400)
    },
    [flush],
  )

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
    style: { display: 'grid', gap: '10px', padding: '4px 0 24px' },
    children: [
      status !== 'idle'
        ? jsx('div', {
            role: 'status',
            'aria-live': 'polite',
            style: {
              fontSize: '11px',
              color: status === 'error' ? 'var(--dt-destructive)' : 'var(--ui-text-tertiary)',
            },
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
      return jsx('div', {
        style: { fontSize: '12px', color: 'var(--ui-text-tertiary)' },
        children: t('app.loading'),
      })
    }
    const shared = { api, config: config.data, save, t }
    if (section === 'appearance') return jsx(AppearanceSection, shared)
    if (section === 'game') return jsx(GamePageSection, shared)
    if (section === 'prices') return jsx(PricesSection, shared)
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
    render: () => jsx(SettingsPage, { section: 'account' }),
    children: SECTION_IDS.map((id) => ({
      id,
      title: pick(TITLES[id], id),
      render: () => jsx(SettingsPage, { section: id }),
    })),
  }
}
