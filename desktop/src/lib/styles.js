/** One stylesheet per plugin, injected into the document the app renders in. */
export const STYLE_ID = 'hermes-backloggd-styles'

/**
 * Add (or update) the plugin's stylesheet. Idempotent: a second call reuses the
 * element a previous registration created, so a re-register never stacks
 * duplicates. Returns a disposer; a missing document (tests, SSR-ish hosts) is a
 * no-op so the plugin keeps working without styling.
 */
export function injectStyles(doc, css, id = STYLE_ID) {
  if (!doc || !doc.head || typeof doc.createElement !== 'function' || !css) {
    return () => {}
  }

  let element = typeof doc.getElementById === 'function' ? doc.getElementById(id) : null
  if (!element) {
    element = doc.createElement('style')
    element.id = id
    doc.head.append(element)
  }
  element.textContent = css

  return () => {
    element.remove()
  }
}

export function removeStyles(doc, id = STYLE_ID) {
  if (!doc || typeof doc.getElementById !== 'function') return
  doc.getElementById(id)?.remove()
}
