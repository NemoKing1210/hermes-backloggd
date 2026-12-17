const EDITABLE = new Set(['INPUT', 'TEXTAREA', 'SELECT'])

/** `/` asks for the search field — unless the keystroke belongs to a field. */
export function shouldFocusSearch(event) {
  if (!event || event.key !== '/') return false
  if (event.metaKey || event.ctrlKey || event.altKey) return false
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return false
  const target = event.target
  if (target?.isContentEditable) return false
  if (target?.closest?.('[role="dialog"], [aria-modal="true"]')) return false
  if (
    typeof document !== 'undefined' &&
    document.querySelector('[role="dialog"], [aria-modal="true"]')
  ) {
    return false
  }
  return !EDITABLE.has(target?.tagName)
}
