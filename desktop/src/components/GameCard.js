import { Badge, Codicon, Skeleton, host } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { Cover } from './Cover.js'
import { ratingTone } from '../lib/rating.js'

function statusLabel(game, t) {
  const first = game.statuses?.[0]
  return first ? t(`status.${first}`) : null
}

export function GameCard({ game, meta, onOpen, priority = false, t }) {
  const community = meta?.[game.slug]?.community_rating
  const open = () => (onOpen ? onOpen(game) : host.openExternal(game.url))

  return jsxs('button', {
    type: 'button',
    className: 'hg-card',
    'data-focus-id': game.slug,
    onClick: open,
    title: game.title,
    children: [
      jsxs('span', {
        className: 'hg-card__poster',
        children: [
          jsx(Cover, {
            className: 'hg-card__img',
            fallback: game.title,
            fallbackClassName: 'hg-card__fallback',
            priority,
            src: game.cover,
          }),
          game.favorite
            ? jsx('span', {
                className: 'hg-card__fav',
                title: t('library.favorite'),
                children: jsx(Codicon, { name: 'star-full' }),
              })
            : null,
          game.rating !== null && game.rating !== undefined
            ? jsx('span', {
                className: `hg-card__rating ${ratingTone(game.rating)}`,
                children: t('library.card_rating', { value: game.rating }),
              })
            : null,
        ],
      }),
      jsx('span', { className: 'hg-card__title', children: game.title }),
      jsxs('span', {
        className: 'hg-card__badges',
        children: [
          statusLabel(game, t)
            ? jsx(Badge, { variant: 'secondary', children: statusLabel(game, t) })
            : null,
          community
            ? jsx(Badge, {
                variant: 'outline',
                children: t('library.community', { value: community }),
              })
            : null,
        ],
      }),
    ],
  })
}

export function GameCardSkeleton() {
  return jsxs('div', {
    className: 'hg-card',
    children: [
      jsx(Skeleton, { className: 'hg-skeleton hg-skeleton--poster' }),
      jsx(Skeleton, { className: 'hg-skeleton hg-skeleton--line' }),
    ],
  })
}
