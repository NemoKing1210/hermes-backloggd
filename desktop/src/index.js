import {
  Button,
  Codicon,
  COMPOSER_AREAS,
  PALETTE_AREA,
  ROUTES_AREA,
  SIDEBAR_NAV_AREA,
  host,
  pluginSettingsHref,
  useValue,
} from '@hermes/plugin-sdk'
import { jsx } from 'react/jsx-runtime'
import styles from './styles.css'
import { setRest } from './api.js'
import { PAGE_PATH } from './const.js'
import { BUNDLES } from './i18n.js'
import { injectStyles } from './lib/styles.js'
import { App } from './pages/App.js'
import { settingsPage } from './pages/SettingsPage.js'
import { $config } from './state.js'

function ComposerButton({ label }) {
  const config = useValue($config)
  if (config?.blocks?.chatButton === false) return null
  return jsx(Button, {
    variant: 'ghost',
    size: 'icon-sm',
    'aria-label': label,
    title: label,
    onClick: () => host.navigate(PAGE_PATH),
    children: jsx(Codicon, { name: 'game' }),
  })
}

function translate(ctx) {
  return (key, fallback) => {
    const value = ctx.i18n?.t?.(key)
    return value && value !== key ? value : fallback
  }
}

function contributions(ctx) {
  const pick = translate(ctx)
  return [
    {
      id: 'page',
      area: ROUTES_AREA,
      data: { path: PAGE_PATH },
      render: () => jsx(App, { ctx }),
    },
    {
      id: 'nav',
      area: SIDEBAR_NAV_AREA,
      order: 61,
      data: { path: PAGE_PATH, label: pick('nav.games', 'Backloggd'), codicon: 'game' },
    },
    {
      id: 'open',
      area: PALETTE_AREA,
      data: {
        id: 'hermes-backloggd.open',
        label: pick('palette.open', 'Games: open library'),
        keywords: ['games', 'backloggd'],
        run: () => host.navigate(PAGE_PATH),
      },
    },
    {
      id: 'suggest',
      area: PALETTE_AREA,
      data: {
        id: 'hermes-backloggd.suggest',
        label: pick('palette.suggest', 'Games: what to play'),
        keywords: ['suggest', 'play'],
        run: () => host.navigate(PAGE_PATH),
      },
    },
    {
      id: 'sync',
      area: PALETTE_AREA,
      data: {
        id: 'hermes-backloggd.sync',
        label: pick('palette.sync', 'Games: sync now'),
        keywords: ['sync', 'refresh'],
        run: () => ctx.rest('/sync', { method: 'POST', body: {} }),
      },
    },
    {
      id: 'settings',
      area: PALETTE_AREA,
      data: {
        id: 'hermes-backloggd.settings',
        label: pick('palette.settings', 'Games: settings'),
        keywords: ['settings'],
        run: () => host.navigate(pluginSettingsHref('hermes-backloggd')),
      },
    },
    {
      id: 'composer',
      area: COMPOSER_AREAS.actions,
      render: () => jsx(ComposerButton, { label: pick('composer.games', 'Games') }),
    },
  ]
}

export default {
  id: 'hermes-backloggd',
  name: 'Backloggd',
  defaultEnabled: false,
  register(ctx) {
    setRest(ctx.rest)
    ctx.i18n?.register?.(BUNDLES)

    const disposeStyles = injectStyles(typeof document === 'undefined' ? null : document, styles)
    let disposeContributions = null
    let disposeSettings = null
    let disposeLocale = null

    const contribute = () => {
      disposeContributions?.()
      disposeSettings?.()
      disposeContributions = ctx.registerMany(contributions(ctx))
      disposeSettings = ctx.registerSettingsPage?.(settingsPage(ctx, translate(ctx)))
    }

    contribute()
    disposeLocale = ctx.i18n?.onLocaleChange?.(contribute)
    ctx.onDispose?.(() => {
      disposeLocale?.()
      disposeContributions?.()
      disposeSettings?.()
      disposeStyles?.()
    })
    Promise.resolve(ctx.rest?.('/config'))
      .then((config) => {
        if (config && typeof config === 'object') $config.set(config)
      })
      .catch(() => {})
  },
}
