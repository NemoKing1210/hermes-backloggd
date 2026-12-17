import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ID } from '../../desktop/src/const.js'
import {
  LOADING_CONTROL_ID,
  LOADING_CONTROLS,
  LOADING_STATES,
  LOADING_TARGETS,
  queryKeyForTarget,
  shouldHoldRequest,
} from '../../preview/loading.js'

test('loading control offers off and the five skeleton targets', () => {
  assert.equal(LOADING_CONTROL_ID, 'loading')
  assert.deepEqual(LOADING_TARGETS, ['none', 'app', 'library', 'stats', 'settings', 'play'])
  assert.equal(LOADING_CONTROLS.length, 1)
  const [control] = LOADING_CONTROLS
  assert.equal(control.id, 'loading')
  assert.equal(control.type, 'select')
  assert.equal(control.defaultValue, 'none')
  assert.match(control.description, /pending/i)
  assert.equal(typeof control.visibleWhen, 'function')
  assert.equal(control.visibleWhen({}, {}), false)
  assert.deepEqual(
    control.options.map((option) => option.value),
    LOADING_TARGETS
  )
})

test('loading states preset control values and routes', () => {
  const byId = Object.fromEntries(LOADING_STATES.map((state) => [state.id, state]))
  assert.deepEqual(Object.keys(byId).sort(), [
    'loading-app',
    'loading-library',
    'loading-play',
    'loading-settings',
    'loading-stats',
  ])
  assert.deepEqual(byId['loading-app'].controls, { loading: 'app' })
  assert.equal(byId['loading-app'].route.view, 'page')
  assert.deepEqual(byId['loading-library'].controls, { loading: 'library' })
  assert.deepEqual(byId['loading-stats'].controls, { loading: 'stats' })
  assert.deepEqual(byId['loading-settings'].controls, { loading: 'settings' })
  assert.equal(byId['loading-settings'].route.view, 'settings')
  assert.equal(byId['loading-settings'].route.section, 'account')
  assert.deepEqual(byId['loading-play'].controls, { loading: 'play' })
})

test('shouldHoldRequest holds only the request matching the selected target', () => {
  assert.equal(shouldHoldRequest('app', '/health'), true)
  assert.equal(shouldHoldRequest('app', '/health?x=1'), true)
  assert.equal(shouldHoldRequest('app', '/config'), false)
  assert.equal(shouldHoldRequest('library', '/games?section=backlog'), true)
  assert.equal(shouldHoldRequest('library', '/overview'), false)
  assert.equal(shouldHoldRequest('stats', '/stats'), true)
  assert.equal(shouldHoldRequest('settings', '/config'), true)
  assert.equal(shouldHoldRequest('play', '/suggest?limit=8'), true)
  assert.equal(shouldHoldRequest('play', '/games'), false)
  assert.equal(shouldHoldRequest('none', '/health'), false)
  assert.equal(shouldHoldRequest('bogus', '/health'), false)
  assert.equal(shouldHoldRequest(null, '/health'), false)
})

test('queryKeyForTarget maps skeleton targets to query keys', () => {
  assert.deepEqual(queryKeyForTarget('app'), [ID, 'health'])
  assert.deepEqual(queryKeyForTarget('library'), [ID, 'games'])
  assert.deepEqual(queryKeyForTarget('stats'), [ID, 'stats'])
  assert.deepEqual(queryKeyForTarget('settings'), [ID, 'config'])
  assert.deepEqual(queryKeyForTarget('play'), [ID, 'play'])
  assert.equal(queryKeyForTarget('none'), null)
  assert.equal(queryKeyForTarget('bogus'), null)
})

