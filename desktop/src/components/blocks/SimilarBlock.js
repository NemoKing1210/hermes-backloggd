import { Badge } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { signalChips, similarGroups } from '../../lib/blocks.js'
import { Chip, Note, Skeleton } from './MetaBlock.js'

export function SimilarBlock({ error, items, loading, onOpen, t }) {
  if (loading) return jsx(Skeleton, {})
  if (error) return jsx(Note, { text: t('errors.unknown') })
  if (!items?.length) return jsx(Note, { text: t('similar.empty') })

  const groups = similarGroups(items)

  return jsxs('div', {
    style: { display: 'grid', gap: '12px' },
    children: [group(t('similar.fresh'), groups.fresh), group(t('similar.played'), groups.played)],
  })

  function group(label, list) {
    if (!list.length) return null
    return jsxs('div', {
      style: { display: 'grid', gap: '6px' },
      children: [
        jsx('div', {
          style: {
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            color: 'var(--ui-text-tertiary)',
          },
          children: label,
        }),
        ...list.map((item) =>
          jsxs(
            'button',
            {
              type: 'button',
              onClick: () => onOpen?.(item),
              style: {
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 6px',
                border: '1px solid var(--ui-stroke-secondary)',
                borderRadius: '4px',
                background: 'transparent',
                color: 'var(--ui-text-primary)',
                cursor: 'pointer',
                textAlign: 'left',
              },
              children: [
                item.cover
                  ? jsx('img', {
                      src: item.cover,
                      alt: '',
                      loading: 'lazy',
                      style: {
                        width: '28px',
                        height: '38px',
                        objectFit: 'cover',
                        borderRadius: '3px',
                      },
                    })
                  : null,
                jsxs('div', {
                  style: { display: 'grid', gap: '2px', minWidth: 0, flex: 1 },
                  children: [
                    jsx('span', {
                      style: {
                        fontSize: '12px',
                        fontWeight: 500,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      },
                      children: item.title,
                    }),
                    jsxs('div', {
                      style: { display: 'flex', gap: '3px', flexWrap: 'wrap' },
                      children: [
                        ...signalChips(item.signals, t).map((chip) =>
                          jsx(Chip, { children: chip }, chip),
                        ),
                      ],
                    }),
                  ],
                }),
                jsx(Badge, {
                  variant: 'secondary',
                  children: t('similar.score', { score: item.score }),
                }),
              ],
            },
            item.slug,
          ),
        ),
      ],
    })
  }
}
