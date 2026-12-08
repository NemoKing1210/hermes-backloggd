import {
  COMPOSER_AREAS,
  PALETTE_AREA,
  ROUTES_AREA,
  SIDEBAR_NAV_AREA,
  host,
} from '@hermes/plugin-sdk'
import { jsx } from 'react/jsx-runtime'
import { App } from './pages/App.js'

export default {
  id: 'hermes-backloggd',
  name: 'Backloggd',
  defaultEnabled: false,
  register(ctx) {
    ctx.registerMany([
      {
        id: 'page',
        area: ROUTES_AREA,
        data: { path: '/backloggd' },
        render: () => jsx(App, { ctx }),
      },
      {
        id: 'nav',
        area: SIDEBAR_NAV_AREA,
        order: 61,
        data: { path: '/backloggd', label: 'Games', codicon: 'game' },
      },
      {
        id: 'open',
        area: PALETTE_AREA,
        data: {
          id: 'hermes-backloggd.open',
          label: 'Games: open library',
          keywords: ['games', 'backloggd'],
          run: () => host.navigate('/backloggd'),
        },
      },
      {
        id: 'suggest',
        area: PALETTE_AREA,
        data: {
          id: 'hermes-backloggd.suggest',
          label: 'Games: what to play',
          keywords: ['suggest', 'play'],
          run: () => host.navigate('/backloggd'),
        },
      },
      {
        id: 'sync',
        area: PALETTE_AREA,
        data: {
          id: 'hermes-backloggd.sync',
          label: 'Games: sync now',
          keywords: ['sync', 'refresh'],
          run: () => ctx.rest('/sync', { method: 'POST', body: {} }),
        },
      },
      {
        id: 'settings',
        area: PALETTE_AREA,
        data: {
          id: 'hermes-backloggd.settings',
          label: 'Games: settings',
          keywords: ['settings'],
          run: () => host.navigate('/settings?tab=plugins&plugin=hermes-backloggd'),
        },
      },
      {
        id: 'composer',
        area: COMPOSER_AREAS.actions,
        render: () => jsx('span', {}),
      },
    ])
    ctx.registerSettingsPage?.({
      id: 'settings',
      title: 'Backloggd',
      icon: 'game',
      order: 41,
      render: () => jsx('div', { children: 'Settings' }),
    })
  },
}
