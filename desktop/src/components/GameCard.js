import { Codicon, Skeleton, host } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { Cover } from './Cover.js'
import { ratingTone } from '../lib/rating.js'

export function GameCard({ flags, game, meta, onOpen, priority = false, ratio = 'poster', t }) {
  const community = meta?.[game.slug]?.community_rating
  const open = () => (onOpen ? onOpen(game) : host.openExternal(game.url))
  const show = {
    title: flags?.title !== false,
    rating: flags?.rating !== false,
    favorite: flags?.favorite !== false,
    status: flags?.status !== false,
    community: flags?.community !== false,
  }
  const statusId = game.statuses?.[0] ?? null
  const status = show.status && statusId ? t(`status.${statusId}`) : null
  const showCommunity = show.community && Boolean(community)

  return jsxs('button', {
    type: 'button',
    className: 'hg-card',
    'data-focus-id': game.slug,
    onClick: open,
    title: game.title,
    children: [
      jsxs('span', {
        className: `hg-card__poster hg-card__poster--${ratio}`,
        children: [
          jsx(Cover, {
            className: 'hg-card__img',
            fallback: game.title,
            fallbackClassName: 'hg-card__fallback',
            priority,
            src: game.cover,
          }),
          show.favorite && game.favorite
            ? jsx('span', {
                className: 'hg-card__fav',
                title: t('library.favorite'),
                children: jsx(Codicon, { name: 'star-full' }),
              })
            : null,
          show.rating && game.rating !== null && game.rating !== undefined
            ? jsx('span', {
                className: `hg-card__rating ${ratingTone(game.rating)}`,
                children: t('library.card_rating', { value: game.rating }),
              })
            : null,
        ],
      }),
      show.title ? jsx('span', { className: 'hg-card__title', children: game.title }) : null,
      status || showCommunity
        ? jsxs('span', {
            className: 'hg-card__badges',
            children: [
              status
                ? jsxs('span', {
                    className: 'hg-card__status',
                    children: [
                      jsx('span', {
                        className: `hg-status-dot hg-status-dot--${statusId}`,
                        'aria-hidden': 'true',
                      }),
                      jsx('span', { className: 'hg-card__status-text', children: status }),
                    ],
                  })
                : null,
              showCommunity
                ? jsx('span', {
                    className: 'hg-card__community',
                    title: t('library.community', { value: community }),
                    children: `★ ${community}`,
                  })
                : null,
            ],
          })
        : null,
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
