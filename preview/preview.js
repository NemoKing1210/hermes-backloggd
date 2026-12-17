import { useEffect, useRef, useState } from 'react'
import { Fragment, jsx } from 'react/jsx-runtime'
import { definePreview, icons } from '@nemoking/hermes-plugin-preview'
import { getApi, setRest } from '../desktop/src/api.js'
import { ID } from '../desktop/src/const.js'
import { BUNDLES } from '../desktop/src/i18n.js'
import { App } from '../desktop/src/pages/App.js'
import { SettingsPage } from '../desktop/src/pages/SettingsPage.js'
import { saveTab } from '../desktop/src/lib/prefs.js'
import pluginStyles from '../desktop/src/styles.css'
import scenariosData from './scenarios.json'
import staticBackend from './static-backend.js'
import {
  LOADING_CONTROLS,
  LOADING_CONTROL_ID,
  LOADING_STATES,
  queryKeyForTarget,
  shouldHoldRequest,
} from './loading.js'

const LOCALES = [
  ['en', 'English'],
  ['ru', 'Русский'],
  ['uk', 'Українська'],
  ['es', 'Español'],
  ['pt', 'Português'],
  ['de', 'Deutsch'],
  ['fr', 'Français'],
  ['it', 'Italiano'],
  ['tr', 'Türkçe'],
  ['zh', '中文'],
  ['zh-hant', '繁體中文'],
  ['ja', '日本語'],
  ['ko', '한국어'],
  ['ar', 'العربية'],
]

const SCENARIOS = Object.entries(scenariosData.scenarios).map(([id, spec]) => ({
  id,
  label: spec.label,
  description: spec.description,
}))

const NAVIGATION = [
  {
    id: 'views',
    label: 'Games',
    items: [
      {
        id: 'page',
        label: 'Library & stats',
        view: 'page',
        section: 'library',
        icon: icons.CreditCard,
      },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    nested: true,
    items: [
      {
        id: 'settings:account',
        label: 'Account',
        view: 'settings',
        section: 'account',
        icon: icons.Settings,
      },
      {
        id: 'settings:profile',
        label: 'Profile',
        view: 'settings',
        section: 'profile',
        icon: icons.Settings,
      },
      {
        id: 'settings:library',
        label: 'Library',
        view: 'settings',
        section: 'library',
        icon: icons.Layers3,
      },
      {
        id: 'settings:game',
        label: 'Game page',
        view: 'settings',
        section: 'game',
        icon: icons.CreditCard,
      },
      {
        id: 'settings:stats',
        label: 'Statistics',
        view: 'settings',
        section: 'stats',
        icon: icons.BarChart3,
      },
      {
        id: 'settings:prices',
        label: 'Prices',
        view: 'settings',
        section: 'prices',
        icon: icons.Clock,
      },
      {
        id: 'settings:notifications',
        label: 'Notifications',
        view: 'settings',
        section: 'notifications',
        icon: icons.Clock,
      },
      {
        id: 'settings:data',
        label: 'Data',
        view: 'settings',
        section: 'data',
        icon: icons.Archive,
      },
      {
        id: 'settings:about',
        label: 'About',
        view: 'settings',
        section: 'about',
        icon: icons.Info,
      },
    ],
  },
]

const ctxByServices = new WeakMap()

function makeCtx(services) {
  if (ctxByServices.has(services)) return ctxByServices.get(services)
  const ctx = {
    rest: services.rest,
    storage: services.storage,
    os: {
      openExternal: async (url) => services.os.openExternal(url),
      writeClipboard: async (text) => services.os.writeClipboard(text),
    },
    setInterval: (fn, ms) => services.timers.setInterval(fn, ms),
  }
  ctxByServices.set(services, ctx)
  return ctx
}

const NEVER = new Promise(() => {})

function PreviewScreen({ view, section, target, services, ctx }) {
  const [generation, setGeneration] = useState(0)
  const previous = useRef(undefined)

  useEffect(() => {
    if (previous.current === target) return
    const initial = previous.current === undefined
    previous.current = target
    if (initial && target === 'none') return
    const queryKey = queryKeyForTarget(target)
    if (queryKey) services.queryClient.removeQueries?.({ queryKey })
    saveTab(services.storage, target === 'stats' ? 'stats' : 'library')
    setGeneration((value) => value + 1)
  }, [target, services])

  const content =
    view === 'settings'
      ? jsx('div', {
          className: 'pv-settings',
          children: jsx(SettingsPage, { ctx, section: section || 'account' }),
        })
      : jsx(App, {
          ctx,
          initialTab: target === 'stats' ? 'stats' : 'library',
          initialPlaying: target === 'play',
        })
  return jsx(Fragment, { key: `${ID}-${generation}`, children: content })
}

export default definePreview({
  navigation: NAVIGATION,
  scenarios: SCENARIOS,
  locales: LOCALES,
  controls: LOADING_CONTROLS,
  states: LOADING_STATES,
  i18n: BUNDLES,
  styles: [pluginStyles],
  staticBackend,
  setup(services) {
    setRest(services.rest)
    services.rest.use(async (request, next) => {
      const target = services.controls.get(LOADING_CONTROL_ID)
      if (shouldHoldRequest(target, request.path)) return NEVER
      return next(request)
    })
    return {
      onLocaleChange(locale) {
        return getApi()
          .setClientLocale(locale)
          .then(() => services.queryClient.invalidateQueries({ queryKey: [ID] }))
          .catch(() => {})
      },
    }
  },
  render({ view, section, services, controls }) {
    const ctx = makeCtx(services)
    return jsx(PreviewScreen, {
      view,
      section,
      target: controls?.[LOADING_CONTROL_ID] || 'none',
      services,
      ctx,
    })
  },
})
