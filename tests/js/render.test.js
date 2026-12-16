import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Cover } from '../../desktop/src/components/Cover.js'
import { BarChart } from '../../desktop/src/components/charts/BarChart.js'
import { StatTile } from '../../desktop/src/components/charts/StatTile.js'

test('Cover renders an image with alt text or a hidden fallback', () => {
  const image = renderToStaticMarkup(
    createElement(Cover, { alt: 'Hades', src: 'https://example.test/cover.jpg', className: 'c' }),
  )
  assert.match(image, /<img/)
  assert.match(image, /alt="Hades"/)
  assert.match(image, /loading="lazy"/)
  const priority = renderToStaticMarkup(
    createElement(Cover, { alt: 'Hades', src: 'https://example.test/cover.jpg', priority: true }),
  )
  assert.match(priority, /loading="eager"/)

  const fallback = renderToStaticMarkup(
    createElement(Cover, {
      alt: 'Hades',
      src: null,
      fallback: 'Hades',
      fallbackClassName: 'f',
    }),
  )
  assert.match(fallback, /aria-hidden="true"/)
  assert.doesNotMatch(fallback, /<img/)
  assert.match(fallback, /Hades/)
})

test('charts and stat tiles render their labels and values', () => {
  const bar = renderToStaticMarkup(
    createElement(BarChart, {
      items: [
        { key: 'a', label: 'Action', value: 4 },
        { key: 'b', label: 'RPG', value: 2 },
      ],
    }),
  )
  assert.match(bar, /Action/)
  assert.match(bar, /RPG/)

  const tile = renderToStaticMarkup(
    createElement(StatTile, { label: 'Games', value: 42, hint: 'in library' }),
  )
  assert.match(tile, /Games/)
  assert.match(tile, /42/)
  assert.match(tile, /in library/)
})
