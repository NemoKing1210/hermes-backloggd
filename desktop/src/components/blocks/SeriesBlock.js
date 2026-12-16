import { Badge } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { Cover } from '../Cover.js'
import { Note } from './MetaBlock.js'

export function SeriesBlock({ items, limit = 0, onOpen, t }) {
  if (!items?.length) return jsx(Note, { text: t('similar.empty') })

  const shown = limit > 0 ? items.slice(0, limit) : items

  return jsx('div', {
    className: 'hg-stack hg-stack--xs',
    children: shown.map((game, index) =>
      jsxs(
        'button',
        {
          type: 'button',
          className: 'hg-series-row',
          onClick: () => onOpen?.(game),
          children: [
            jsx('span', { className: 'hg-series-row__index', children: index + 1 }),
            jsx(Cover, {
              className: 'hg-series-row__cover',
              fallbackClassName: 'hg-series-row__cover',
              src: game.cover,
            }),
            jsx('span', { className: 'hg-grow', children: game.title }),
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
