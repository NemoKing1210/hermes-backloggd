import { test } from 'node:test'
import assert from 'node:assert/strict'
import { STYLE_ID, injectStyles, removeStyles } from '../../desktop/src/lib/styles.js'

function fakeDocument() {
  const elements = []
  const head = {
    append(node) {
      elements.push(node)
    },
  }
  const doc = {
    head,
    createElement(tag) {
      return {
        tag,
        id: '',
        textContent: '',
        remove() {
          const index = elements.indexOf(this)
          if (index >= 0) elements.splice(index, 1)
        },
      }
    },
    getElementById(id) {
      return elements.find((node) => node.id === id) ?? null
    },
  }
  return { doc, elements }
}

test('injectStyles adds one style element and reuses it', () => {
  const { doc, elements } = fakeDocument()

  const dispose = injectStyles(doc, '.a{}')
  assert.equal(elements.length, 1)
  assert.equal(elements[0].id, STYLE_ID)
  assert.equal(elements[0].textContent, '.a{}')

  injectStyles(doc, '.b{}')
  assert.equal(elements.length, 1)
  assert.equal(elements[0].textContent, '.b{}')

  dispose()
  assert.equal(elements.length, 0)
})

test('injectStyles tolerates a missing document', () => {
  const dispose = injectStyles(null, '.a{}')
  assert.equal(typeof dispose, 'function')
  assert.doesNotThrow(dispose)
  assert.doesNotThrow(() => removeStyles(null))
})

test('removeStyles removes the injected element', () => {
  const { doc, elements } = fakeDocument()

  injectStyles(doc, '.a{}')
  removeStyles(doc)
  assert.equal(elements.length, 0)
})
