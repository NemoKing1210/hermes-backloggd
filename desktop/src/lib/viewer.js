const KEYS = {
  ArrowRight: 'next',
  ArrowLeft: 'prev',
  Escape: 'close',
  0: 'reset',
  '+': 'zoom_in',
  '=': 'zoom_in',
  '-': 'zoom_out',
  _: 'zoom_out',
}

export function keyToAction(key) {
  return KEYS[key] ?? null
}

export function clampZoom(zoom) {
  const value = Number(zoom)
  if (!Number.isFinite(value)) return 1
  return Math.min(4, Math.max(1, value))
}

export function nextIndex(index, length, delta) {
  if (!length) return 0
  return (((index + delta) % length) + length) % length
}

export function panBounds(scale, width, height, offset) {
  const maxX = Math.max(0, ((scale - 1) * width) / 2)
  const maxY = Math.max(0, ((scale - 1) * height) / 2)
  return {
    x: Math.min(maxX, Math.max(-maxX, offset.x)),
    y: Math.min(maxY, Math.max(-maxY, offset.y)),
  }
}
