import { useEffect, useRef, useState } from 'react'
import { jsx } from 'react/jsx-runtime'

/**
 * A poster/cover image that never leaves a hole: it fades in once decoded and
 * swaps to its own placeholder when the URL is missing or dead.
 */
export function Cover({ alt = '', className, fallback, fallbackClassName, priority = false, src }) {
  const [status, setStatus] = useState(src ? 'loading' : 'error')
  const imgRef = useRef(null)

  useEffect(() => {
    setStatus(src ? 'loading' : 'error')
  }, [src])

  useEffect(() => {
    // A cached image can finish before React attaches onLoad — or fail that
    // way. Ask the element on every commit, including after a fallback swap.
    const settled = imageStatus(imgRef.current)
    if (settled) setStatus(settled)
  })

  if (!src || status === 'error') {
    return jsx('span', {
      className: join(fallbackClassName, 'hg-cover-fallback'),
      'aria-hidden': 'true',
      children: fallback,
    })
  }

  return jsx('img', {
    ref: imgRef,
    src,
    alt,
    className: join(className, 'hg-cover', status === 'loaded' && 'hg-cover--loaded'),
    decoding: 'async',
    loading: priority ? 'eager' : 'lazy',
    fetchPriority: priority ? 'high' : undefined,
    onError: () => setStatus('error'),
    onLoad: () => setStatus('loaded'),
  })
}

/** What a finished <img> element tells us about itself. */
export function imageStatus(node) {
  if (!node?.complete) return null
  return node.naturalWidth > 0 ? 'loaded' : 'error'
}

function join(...parts) {
  return parts.filter(Boolean).join(' ')
}
