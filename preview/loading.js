import { ID } from '../desktop/src/const.js'

export const LOADING_CONTROL_ID = 'loading'
export const LOADING_TARGETS = ['none', 'app', 'library', 'stats', 'settings', 'play']

const HOLD_PATHS = {
  app: '/health',
  library: '/games',
  stats: '/stats',
  settings: '/config',
  play: '/suggest',
}

const QUERY_KEYS = {
  app: [ID, 'health'],
  library: [ID, 'games'],
  stats: [ID, 'stats'],
  settings: [ID, 'config'],
  play: [ID, 'play'],
}

export const LOADING_CONTROLS = [
  {
    id: LOADING_CONTROL_ID,
    type: 'select',
    label: 'Loading target',
    description: 'Keeps the selected request pending to inspect its loading skeleton',
    group: 'Loading states',
    visibleWhen: () => false,
    defaultValue: 'none',
    options: [
      { value: 'none', label: 'Off' },
      { value: 'app', label: 'App screen' },
      { value: 'library', label: 'Library grid' },
      { value: 'stats', label: 'Statistics page' },
      { value: 'settings', label: 'Settings screen' },
      { value: 'play', label: 'What-to-play dialog' },
    ],
  },
]

export const LOADING_STATES = [
  {
    id: 'loading-app',
    label: 'App skeleton',
    description: 'Health request stays pending on the library page',
    controls: { loading: 'app' },
    route: { view: 'page', section: 'library' },
  },
  {
    id: 'loading-library',
    label: 'Library skeleton',
    description: 'Games request stays pending in the library grid',
    controls: { loading: 'library' },
    route: { view: 'page', section: 'library' },
  },
  {
    id: 'loading-stats',
    label: 'Stats skeleton',
    description: 'Stats request stays pending on the statistics tab',
    controls: { loading: 'stats' },
    route: { view: 'page', section: 'stats' },
  },
  {
    id: 'loading-settings',
    label: 'Settings skeleton',
    description: 'Config request stays pending in Settings',
    controls: { loading: 'settings' },
    route: { view: 'settings', section: 'account' },
  },
  {
    id: 'loading-play',
    label: 'Play dialog skeleton',
    description: 'Suggestions request stays pending in the what-to-play dialog',
    controls: { loading: 'play' },
    route: { view: 'page', section: 'library' },
  },
]

export function shouldHoldRequest(target, requestPath) {
  const expected = HOLD_PATHS[target]
  if (!expected) return false
  const path = String(requestPath || '').split('?')[0]
  return path === expected
}

export function queryKeyForTarget(target) {
  return QUERY_KEYS[target] ? [...QUERY_KEYS[target]] : null
}
