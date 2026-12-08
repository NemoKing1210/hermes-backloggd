import {
  Button,
  Codicon,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@hermes/plugin-sdk'
import { useCallback, useEffect, useRef, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { clampZoom, keyToAction, nextIndex, panBounds } from '../lib/viewer.js'

export function ScreenshotViewer({ ctx, index, onClose, onIndex, shots, t }) {
  const shot = shots[index]
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const drag = useRef(null)
  const frame = useRef(null)

  const reset = useCallback(() => {
    setZoom(1)
    setOffset({ x: 0, y: 0 })
  }, [])

  const go = useCallback(
    (delta) => {
      onIndex(nextIndex(index, shots.length, delta))
      reset()
    },
    [index, onIndex, reset, shots.length],
  )

  useEffect(() => {
    const onKey = (event) => {
      const action = keyToAction(event.key)
      if (!action) return
      event.preventDefault()
      if (action === 'next') go(1)
      if (action === 'prev') go(-1)
      if (action === 'reset') reset()
      if (action === 'close') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose, reset])

  if (!shot) return null

  const width = frame.current?.clientWidth ?? 800
  const height = frame.current?.clientHeight ?? 600
  const transformed = `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`

  return jsx(Dialog, {
    open: true,
    onOpenChange: (open) => {
      if (!open) onClose()
    },
    children: jsxs(DialogContent, {
      style: {
        maxWidth: '92vw',
        width: '92vw',
        height: '90vh',
        display: 'grid',
        gridTemplateRows: '1fr auto',
      },
      children: [
        jsx(DialogTitle, {
          style: { position: 'absolute', left: '-9999px' },
          children: shot.alt ?? t('blocks.screenshots'),
        }),
        jsx(DialogDescription, {
          style: { position: 'absolute', left: '-9999px' },
          children: t('viewer.hint'),
        }),
        jsxs('div', {
          ref: frame,
          onWheel: (event) => {
            event.preventDefault()
            const next = clampZoom(zoom * (event.deltaY < 0 ? 1.15 : 0.87))
            setOffset((current) => panBounds(next, width, height, current))
            setZoom(next)
          },
          onDoubleClick: () => (zoom > 1 ? reset() : setZoom(2)),
          onPointerDown: (event) => {
            if (zoom <= 1) return
            drag.current = { x: event.clientX - offset.x, y: event.clientY - offset.y }
            event.currentTarget.setPointerCapture?.(event.pointerId)
          },
          onPointerMove: (event) => {
            if (!drag.current) return
            const next = { x: event.clientX - drag.current.x, y: event.clientY - drag.current.y }
            setOffset(panBounds(zoom, width, height, next))
          },
          onPointerUp: () => {
            drag.current = null
          },
          style: {
            position: 'relative',
            display: 'grid',
            placeItems: 'center',
            overflow: 'hidden',
            background: 'var(--ui-surface-background)',
            borderRadius: '6px',
            cursor: zoom > 1 ? 'grab' : 'zoom-in',
            userSelect: 'none',
            touchAction: 'none',
          },
          children: [
            jsx('img', {
              src: shot.full,
              alt: shot.alt ?? '',
              draggable: false,
              style: {
                maxWidth: '100%',
                maxHeight: '100%',
                transform: transformed,
                transition: drag.current ? 'none' : 'transform 90ms ease-out',
              },
            }),
            jsxs('div', {
              style: {
                position: 'absolute',
                top: '8px',
                right: '8px',
                display: 'flex',
                gap: '4px',
              },
              children: [
                jsx(Button, {
                  variant: 'secondary',
                  size: 'icon-xs',
                  'aria-label': t('viewer.open_original'),
                  onClick: () => {
                    const opened = ctx?.os?.openExternal?.(shot.full)
                    if (opened === undefined)
                      window.open(shot.full, '_blank', 'noopener,noreferrer')
                  },
                  children: jsx(Codicon, { name: 'link-external' }),
                }),
                jsx(Button, {
                  variant: 'secondary',
                  size: 'icon-xs',
                  'aria-label': t('viewer.reset'),
                  onClick: reset,
                  children: jsx(Codicon, { name: 'screen-normal' }),
                }),
                jsx(Button, {
                  variant: 'secondary',
                  size: 'icon-xs',
                  'aria-label': t('viewer.close'),
                  onClick: onClose,
                  children: jsx(Codicon, { name: 'close' }),
                }),
              ],
            }),
            jsx(Button, {
              variant: 'secondary',
              size: 'icon-sm',
              'aria-label': t('viewer.prev'),
              onClick: () => go(-1),
              style: {
                position: 'absolute',
                left: '8px',
                top: '50%',
                transform: 'translateY(-50%)',
              },
              children: jsx(Codicon, { name: 'chevron-left' }),
            }),
            jsx(Button, {
              variant: 'secondary',
              size: 'icon-sm',
              'aria-label': t('viewer.next'),
              onClick: () => go(1),
              style: {
                position: 'absolute',
                right: '8px',
                top: '50%',
                transform: 'translateY(-50%)',
              },
              children: jsx(Codicon, { name: 'chevron-right' }),
            }),
          ],
        }),
        jsx('div', {
          role: 'list',
          'aria-label': t('blocks.screenshots'),
          style: {
            display: 'flex',
            gap: '6px',
            overflowX: 'auto',
            padding: '8px 2px 2px',
          },
          children: shots.map((item, i) =>
            jsx(
              'button',
              {
                type: 'button',
                role: 'listitem',
                'aria-current': i === index,
                'aria-label': t('viewer.go_to', { index: i + 1 }),
                onClick: () => {
                  onIndex(i)
                  reset()
                },
                style: {
                  padding: 0,
                  border: i === index ? '2px solid var(--ui-accent)' : '1px solid var(--ui-stroke-secondary)',
                  borderRadius: '4px',
                  background: 'transparent',
                  cursor: 'pointer',
                  flex: 'none',
                },
                children: jsx('img', {
                  src: item.thumbnail,
                  alt: '',
                  loading: 'lazy',
                  style: { width: '84px', height: '48px', objectFit: 'cover', display: 'block' },
                }),
              },
              item.full ?? i,
            ),
          ),
        }),
      ],
    }),
  })
}
