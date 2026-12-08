const SAFE_ID = /^[\w-]+$/

/** The `data-focus-id` a click came from, so focus can find its way back. */
export function focusId(node) {
  const id = node?.getAttribute?.('data-focus-id')
  return typeof id === 'string' ? id : ''
}

/**
 * Focus the element with `id` once it exists — the library renders its cards
 * only after the query resolves, so a single synchronous lookup is not enough.
 */
export function restoreFocus(
  doc,
  id,
  { timeout = 2000, schedule = defaultSchedule, now = Date.now } = {},
) {
  if (!id || !SAFE_ID.test(id) || typeof doc?.querySelector !== 'function') return () => {}
  const deadline = now() + timeout
  let cancelled = false
  const step = () => {
    if (cancelled) return
    const target = doc.querySelector(`[data-focus-id="${id}"]`)
    if (target && typeof target.focus === 'function') {
      target.focus()
      return
    }
    if (now() >= deadline) return
    schedule(step)
  }
  schedule(step)
  return () => {
    cancelled = true
  }
}

function defaultSchedule(fn) {
  if (typeof globalThis.requestAnimationFrame === 'function') {
    globalThis.requestAnimationFrame(() => fn())
  } else {
    setTimeout(fn, 16)
  }
}
