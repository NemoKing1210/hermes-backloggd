import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Skeleton,
} from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { reasonLabel } from '../lib/suggest.js'

/** A dismissible panel that suggests what to play from the backlog and wishlist. */
export function PlayDialog({ error, items, loading, onAnother, onClose, onOpen, t }) {
  return jsx(Dialog, {
    open: true,
    onOpenChange: (open) => {
      if (!open) onClose?.()
    },
    children: jsxs(DialogContent, {
      className: 'hg-dialog',
      children: [
        jsxs(DialogHeader, {
          children: [
            jsx(DialogTitle, { children: t('play.title') }),
            jsx(DialogDescription, { children: t('play.body') }),
          ],
        }),
        body(),
        jsxs(DialogFooter, {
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
    if (loading) return jsx(Skeleton, { style: { height: '180px' } })
    if (error) return jsx('p', { className: 'hg-note', children: t('errors.unknown') })
    if (!items?.length) return jsx('p', { className: 'hg-note', children: t('play.empty') })
    return jsx('div', {
      className: 'hg-dialog__list',
      children: items.map((item) => {
        const reasons = (item.reasons ?? []).map((reason) => reasonLabel(reason, t)).filter(Boolean)
        return jsxs(
          'button',
          {
            type: 'button',
            className: 'hg-choice',
            onClick: () => onOpen?.(item),
            children: [
              item.cover
                ? jsx('img', {
                    src: item.cover,
                    alt: '',
                    loading: 'lazy',
                    className: 'hg-choice__cover',
                  })
                : jsx('span', { className: 'hg-choice__cover' }),
              jsxs('span', {
                className: 'hg-grow',
                children: [
                  jsxs('span', {
                    className: 'hg-choice__title',
                    children: [
                      item.title,
                      item.rating !== null && item.rating !== undefined
                        ? jsx(Badge, {
                            variant: 'secondary',
                            children: t('library.card_rating', { value: item.rating }),
                          })
                        : null,
                    ],
                  }),
                  reasons.length
                    ? jsx('span', { className: 'hg-choice__meta', children: reasons.join(' · ') })
                    : null,
                ],
              }),
            ],
          },
          item.slug,
        )
      }),
    })
  }
}
