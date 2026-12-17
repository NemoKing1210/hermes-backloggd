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
  const [dragging, setDragging] = useState(false)
  const [failedSrc, setFailedSrc] = useState(null)
  const drag = useRef(null)
  const frame = useRef(null)
  const thumbs = useRef([])

  const reset = useCallback(() => {
    setZoom(1)
    setOffset({ x: 0, y: 0 })
    setDragging(false)
    drag.current = null
  }, [])

  const changeZoom = useCallback((nextZoom) => {
    const next = clampZoom(nextZoom)
    const width = frame.current?.clientWidth ?? 800
    const height = frame.current?.clientHeight ?? 600
    setOffset((current) => panBounds(next, width, height, current))
    setZoom(next)
  }, [])

  const go = useCallback(
    (delta) => {
      onIndex(nextIndex(index, shots.length, delta))
      reset()
    },
    [index, onIndex, reset, shots.length],
  )

  useEffect(() => {
    const node = thumbs.current[index]
    node?.scrollIntoView?.({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [index, shots.length])

  useEffect(() => {
    const onKey = (event) => {
      const action = keyToAction(event.key)
      if (!action) return
      event.preventDefault()
      if (action === 'next') go(1)
      if (action === 'prev') go(-1)
      if (action === 'zoom_in') changeZoom(zoom * 1.25)
      if (action === 'zoom_out') changeZoom(zoom / 1.25)
      if (action === 'reset') reset()
      if (action === 'close') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [changeZoom, go, onClose, reset, zoom])

  if (!shot) return null

  const transformed = `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`
  const failed = failedSrc === shot.full
  const count = shots.length
  const canNavigate = count > 1
  const zoomPercent = Math.round(zoom * 100)
  const cursor = zoom > 1 ? (dragging ? 'grabbing' : 'grab') : 'zoom-in'

  return jsx(Dialog, {
    open: true,
    onOpenChange: (open) => {
      if (!open) onClose()
    },
    children: jsxs(DialogContent, {
      className: 'hg-viewer',
      showCloseButton: false,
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
          className: 'hg-viewer__bar',
          children: [
            jsxs('div', {
              className: 'hg-viewer__meta',
              children: [
                jsx('span', {
                  className: 'hg-viewer__counter hg-num',
                  children: `${index + 1} / ${count}`,
                }),
                jsx('span', {
                  className: 'hg-viewer__caption',
                  children: shot.alt || t('blocks.screenshots'),
                }),
              ],
            }),
            jsxs('div', {
              className: 'hg-viewer__tools',
              children: [
                jsx(Button, {
                  variant: 'secondary',
                  size: 'icon-xs',
                  'aria-label': t('viewer.zoom_out'),
                  disabled: zoom <= 1,
                  onClick: () => changeZoom(zoom / 1.25),
                  children: jsx(Codicon, { name: 'zoom-out' }),
                }),
                jsx('span', {
                  className: 'hg-viewer__zoom hg-num',
                  'aria-hidden': 'true',
                  children: `${zoomPercent}%`,
                }),
                jsx(Button, {
                  variant: 'secondary',
                  size: 'icon-xs',
                  'aria-label': t('viewer.zoom_in'),
                  disabled: zoom >= 4,
                  onClick: () => changeZoom(zoom * 1.25),
                  children: jsx(Codicon, { name: 'zoom-in' }),
                }),
                jsx(Button, {
                  variant: 'secondary',
                  size: 'icon-xs',
                  'aria-label': t('viewer.reset'),
                  disabled: zoom <= 1 && offset.x === 0 && offset.y === 0,
                  onClick: reset,
                  children: jsx(Codicon, { name: 'screen-normal' }),
                }),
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
                  'aria-label': t('viewer.close'),
                  onClick: onClose,
                  children: jsx(Codicon, { name: 'close' }),
                }),
              ],
            }),
          ],
        }),
        jsxs('div', {
          ref: frame,
          className: 'hg-viewer__frame',
          style: { cursor },
          onWheel: (event) => {
            event.preventDefault()
            changeZoom(zoom * (event.deltaY < 0 ? 1.15 : 0.87))
          },
          onDoubleClick: () => (zoom > 1 ? reset() : changeZoom(2)),
          onPointerDown: (event) => {
            if (zoom <= 1) return
            drag.current = { x: event.clientX - offset.x, y: event.clientY - offset.y }
            setDragging(true)
            event.currentTarget.setPointerCapture?.(event.pointerId)
          },
          onPointerMove: (event) => {
            if (!drag.current) return
            const next = { x: event.clientX - drag.current.x, y: event.clientY - drag.current.y }
            const width = frame.current?.clientWidth ?? 800
            const height = frame.current?.clientHeight ?? 600
            setOffset(panBounds(zoom, width, height, next))
          },
          onPointerUp: (event) => {
            drag.current = null
            setDragging(false)
            event.currentTarget.releasePointerCapture?.(event.pointerId)
          },
          onPointerCancel: () => {
            drag.current = null
            setDragging(false)
          },
          children: [
            jsx('div', {
              className: 'hg-viewer__image',
              children: failed
                ? jsx('div', {
                    className: 'hg-viewer__error',
                    role: 'alert',
                    children: t('errors.unknown'),
                  })
                : jsx('img', {
                    src: shot.full,
                    alt: shot.alt ?? '',
                    draggable: false,
                    onError: () => setFailedSrc(shot.full),
                    style: {
                      transform: transformed,
                      transition: drag.current ? 'none' : 'transform 90ms ease-out',
                    },
                  }),
            }),
            canNavigate
              ? jsx(Button, {
                  variant: 'secondary',
                  size: 'icon-sm',
                  'aria-label': t('viewer.prev'),
                  onClick: () => go(-1),
                  onPointerDown: (event) => event.stopPropagation(),
                  className: 'hg-viewer__nav hg-viewer__nav--prev',
                  children: jsx(Codicon, { name: 'chevron-left' }),
                })
              : null,
            canNavigate
              ? jsx(Button, {
                  variant: 'secondary',
                  size: 'icon-sm',
                  'aria-label': t('viewer.next'),
                  onClick: () => go(1),
                  onPointerDown: (event) => event.stopPropagation(),
                  className: 'hg-viewer__nav hg-viewer__nav--next',
                  children: jsx(Codicon, { name: 'chevron-right' }),
                })
              : null,
          ],
        }),
        jsx('div', {
          role: 'list',
          'aria-label': t('blocks.screenshots'),
          className: 'hg-viewer__thumbs',
          children: jsx('div', {
            className: 'hg-viewer__thumbs-track',
            children: shots.map((item, i) =>
              jsx(
                'button',
                {
                  type: 'button',
                  ref: (node) => {
                    thumbs.current[i] = node
                  },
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
        }),
      ],
    }),
  })
}
