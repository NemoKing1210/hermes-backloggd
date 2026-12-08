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
      className: 'hg-viewer',
      children: [
        jsx(DialogTitle, {
          className: 'hg-visually-hidden',
          children: shot.alt ?? t('blocks.screenshots'),
        }),
        jsx(DialogDescription, {
          className: 'hg-visually-hidden',
          children: t('viewer.hint'),
        }),
        jsxs('div', {
          ref: frame,
          className: 'hg-viewer__frame',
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
          style: { cursor: zoom > 1 ? 'grab' : 'zoom-in' },
          children: [
            jsx('div', {
              className: 'hg-viewer__image',
              children: jsx('img', {
                src: shot.full,
                alt: shot.alt ?? '',
                draggable: false,
                style: {
                  transform: transformed,
                  transition: drag.current ? 'none' : 'transform 90ms ease-out',
                },
              }),
            }),
            jsxs('div', {
              className: 'hg-viewer__tools',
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
              className: 'hg-viewer__nav hg-viewer__nav--prev',
              children: jsx(Codicon, { name: 'chevron-left' }),
            }),
            jsx(Button, {
              variant: 'secondary',
              size: 'icon-sm',
              'aria-label': t('viewer.next'),
              onClick: () => go(1),
              className: 'hg-viewer__nav hg-viewer__nav--next',
              children: jsx(Codicon, { name: 'chevron-right' }),
            }),
          ],
        }),
        jsx('div', {
          role: 'list',
          'aria-label': t('blocks.screenshots'),
          className: 'hg-viewer__thumbs',
          children: shots.map((item, i) =>
            jsx(
              'button',
              {
                type: 'button',
                role: 'listitem',
                'aria-current': i === index,
                'aria-label': t('viewer.go_to', { index: i + 1 }),
                className: 'hg-viewer__thumb',
                onClick: () => {
                  onIndex(i)
                  reset()
                },
                children: jsx('img', {
                  src: item.thumbnail,
                  alt: '',
                  loading: 'lazy',
                  className: 'hg-viewer__thumb-img',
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
