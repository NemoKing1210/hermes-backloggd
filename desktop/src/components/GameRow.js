import { Badge, Codicon, host } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { Cover } from './Cover.js'
import { ratingTone } from '../lib/rating.js'

export function GameRow({ game, meta, onOpen, t }) {
  const community = meta?.[game.slug]?.community_rating
  const open = () => (onOpen ? onOpen(game) : host.openExternal(game.url))
  const status = game.statuses?.[0]

  return jsxs('button', {
    type: 'button',
    className: 'hg-list-row',
    'data-focus-id': game.slug,
    onClick: open,
    title: game.title,
    children: [
      jsx(Cover, {
        className: 'hg-list-row__cover',
        fallbackClassName: 'hg-list-row__cover',
        src: game.cover,
      }),
      jsxs('span', {
        className: 'hg-list-row__main',
        children: [
          jsxs('span', {
            className: 'hg-list-row__title',
            children: [
              jsx('span', { children: game.title }),
              game.favorite
                ? jsx(Codicon, { name: 'star-full', title: t('library.favorite') })
                : null,
            ],
          }),
          jsxs('span', {
            className: 'hg-card__badges',
            children: [
              status ? jsx(Badge, { variant: 'secondary', children: t(`status.${status}`) }) : null,
              community
                ? jsx(Badge, {
                    variant: 'outline',
                    children: t('library.community', { value: community }),
                  })
                : null,
            ],
          }),
        ],
      }),
      game.rating !== null && game.rating !== undefined
        ? jsx('span', {
            className: `hg-list-row__rating ${ratingTone(game.rating)}`,
            children: t('library.card_rating', { value: game.rating }),
          })
        : null,
    ],
  })
}
