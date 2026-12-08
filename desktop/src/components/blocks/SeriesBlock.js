import { Badge } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { Note } from './MetaBlock.js'

export function SeriesBlock({ items, onOpen, t }) {
  if (!items?.length) return jsx(Note, { text: t('similar.empty') })

  return jsx('div', {
    style: { display: 'grid', gap: '6px' },
    children: items.map((game) =>
      jsxs(
        'button',
        {
          type: 'button',
          onClick: () => onOpen?.(game),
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
            game.cover
              ? jsx('img', {
                  src: game.cover,
                  alt: '',
                  loading: 'lazy',
                  style: { width: '28px', height: '38px', objectFit: 'cover', borderRadius: '3px' },
                })
              : null,
            jsx('span', {
              style: {
                fontSize: '12px',
                flex: 1,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              },
              children: game.title,
            }),
            game.rating !== null && game.rating !== undefined
              ? jsx(Badge, { variant: 'secondary', children: `${game.rating}/10` })
              : null,
          ],
        },
        game.slug,
      ),
    ),
  })
}
