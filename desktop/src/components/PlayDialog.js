import { Badge, Button, Codicon } from '@hermes/plugin-sdk'
import { useEffect } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { reasonLabel } from '../lib/suggest.js'
import { Note, Skeleton } from './blocks/MetaBlock.js'

/** A dismissible panel that suggests what to play from the backlog and wishlist. */
export function PlayDialog({ error, items, loading, onAnother, onClose, onOpen, t }) {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return jsx('div', {
    style: {
      position: 'fixed',
      inset: 0,
      display: 'grid',
      placeItems: 'center',
      padding: '24px',
      background: 'var(--ui-surface-background)',
      zIndex: 40,
    },
    children: jsxs('div', {
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': t('play.title'),
      style: {
        display: 'grid',
        gap: '12px',
        width: '100%',
        maxWidth: '520px',
        maxHeight: '80vh',
        overflow: 'auto',
        padding: '16px',
        border: '1px solid var(--ui-stroke-secondary)',
        borderRadius: '8px',
        background: 'var(--ui-bg-elevated)',
        color: 'var(--ui-text-primary)',
      },
      children: [
        jsxs('header', {
          style: { display: 'flex', alignItems: 'center', gap: '8px' },
          children: [
            jsx('h2', {
              style: { margin: 0, fontSize: '16px', fontWeight: 600 },
              children: t('play.title'),
            }),
            jsx('div', { style: { flex: 1 } }),
            jsx(Button, {
              variant: 'ghost',
              size: 'icon-sm',
              'aria-label': t('play.close'),
              onClick: onClose,
              children: jsx(Codicon, { name: 'close' }),
            }),
          ],
        }),
        jsx('p', {
          style: { margin: 0, fontSize: '12px', color: 'var(--ui-text-tertiary)' },
          children: t('play.body'),
        }),
        body(),
        jsxs('footer', {
          style: { display: 'flex', gap: '8px', justifyContent: 'flex-end' },
          children: [
            jsx(Button, {
              variant: 'secondary',
              size: 'sm',
              onClick: onAnother,
              disabled: loading,
              children: t('play.another'),
            }),
            jsx(Button, {
              variant: 'ghost',
              size: 'sm',
              onClick: onClose,
              children: t('play.close'),
            }),
          ],
        }),
      ],
    }),
  })

  function body() {
    if (loading) return jsx(Skeleton, {})
    if (error) return jsx(Note, { text: t('errors.unknown') })
    if (!items?.length) return jsx(Note, { text: t('play.empty') })
    return jsx('div', {
      style: { display: 'grid', gap: '6px' },
      children: items.map((item) =>
        jsxs(
          'button',
          {
            type: 'button',
            onClick: () => onOpen?.(item),
            style: {
              display: 'grid',
              gap: '2px',
              padding: '8px',
              textAlign: 'left',
              border: '1px solid var(--ui-stroke-secondary)',
              borderRadius: '6px',
              background: 'transparent',
              color: 'var(--ui-text-primary)',
              cursor: 'pointer',
            },
            children: [
              jsxs('span', {
                style: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' },
                children: [
                  jsx('span', { style: { fontWeight: 500 }, children: item.title }),
                  item.rating !== null && item.rating !== undefined
                    ? jsx(Badge, {
                        variant: 'secondary',
                        children: t('library.card_rating', { value: item.rating }),
                      })
                    : null,
                ],
              }),
              item.reasons?.length
                ? jsx('span', {
                    style: { fontSize: '11px', color: 'var(--ui-text-tertiary)' },
                    children: item.reasons
                      .map((reason) => reasonLabel(reason, t))
                      .filter(Boolean)
                      .join(' · '),
                  })
                : null,
            ],
          },
          item.slug,
        ),
      ),
    })
  }
}
