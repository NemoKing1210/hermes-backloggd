import { test } from 'node:test'
import assert from 'node:assert/strict'
import { renderToStaticMarkup } from 'react-dom/server'
import { jsx } from 'react/jsx-runtime'
import { Cover, imageStatus } from '../../desktop/src/components/Cover.js'

const html = (props) => renderToStaticMarkup(jsx(Cover, props))

test('a cover renders a lazy, async-decoded image', () => {
  const markup = html({ alt: 'Hollow Knight', className: 'hg-card__img', src: 'cover.jpg' })
  assert.match(markup, /<img/)
  assert.match(markup, /loading="lazy"/)
  assert.match(markup, /decoding="async"/)
  assert.match(markup, /alt="Hollow Knight"/)
  assert.match(markup, /class="hg-card__img hg-cover/)
})

test('the first row loads eagerly with high priority', () => {
  const markup = html({ className: 'hg-card__img', priority: true, src: 'cover.jpg' })
  assert.match(markup, /loading="eager"/)
  assert.match(markup, /fetchpriority="high"/i)
})

test('a missing cover keeps the same box with the fallback content', () => {
  const markup = html({
    className: 'hg-card__img',
    fallback: 'Hollow Knight',
    fallbackClassName: 'hg-card__fallback',
  })
  assert.match(markup, /<span/)
  assert.match(markup, /class="hg-card__fallback hg-cover-fallback"/)
  assert.match(markup, /aria-hidden="true"/)
  assert.match(markup, /Hollow Knight/)
  assert.doesNotMatch(markup, /<img/)
})

test('a completed image knows whether it decoded', () => {
  assert.equal(imageStatus(null), null)
  assert.equal(imageStatus({ complete: false }), null)
  assert.equal(imageStatus({ complete: true, naturalWidth: 120 }), 'loaded')
  assert.equal(imageStatus({ complete: true, naturalWidth: 0 }), 'error')
})
