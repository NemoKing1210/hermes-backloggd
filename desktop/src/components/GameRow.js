import { Badge, Codicon, host } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { Cover } from './Cover.js'
import { ratingTone } from '../lib/rating.js'

export function GameRow({ flags, game, meta, onOpen, t }) {
  const community = meta?.[game.slug]?.community_rating
  const open = () => (onOpen ? onOpen(game) : host.openExternal(game.url))
  const status = game.statuses?.[0]
  const show = {
    title: flags?.title !== false,
    rating: flags?.rating !== false,
    favorite: flags?.favorite !== false,
    status: flags?.status !== false,
    community: flags?.community !== false,
  }
  const showStatus = show.status && Boolean(status)
  const showCommunity = show.community && Boolean(community)

  return jsxs('button', {
    type: 'button',
    className: 'hg-list-row',
    'data-focus-id': game.slug,
    onClick: open,
    title: game.title,
    'aria-label': show.title ? undefined : game.title,
    children: [
      jsx(Cover, {
        className: 'hg-list-row__cover',
        fallbackClassName: 'hg-list-row__cover',
        src: game.cover,
      }),
      jsxs('span', {
        className: 'hg-list-row__main',
        children: [
          show.title
            ? jsxs('span', {
                className: 'hg-list-row__title',
                children: [
                  jsx('span', { children: game.title }),
                  show.favorite && game.favorite
                    ? jsx(Codicon, { name: 'star-full', title: t('library.favorite') })
                    : null,
                ],
              })
            : null,
          showStatus || showCommunity
            ? jsxs('span', {
                className: 'hg-card__badges',
                children: [
                  showStatus
                    ? jsx(Badge, { variant: 'secondary', children: t(`status.${status}`) })
                    : null,
                  showCommunity
                    ? jsx(Badge, {
                        variant: 'outline',
                        children: t('library.community', { value: community }),
                      })
                    : null,
                ],
              })
            : null,
        ],
      }),
      show.rating && game.rating !== null && game.rating !== undefined
        ? jsx('span', {
            className: `hg-list-row__rating ${ratingTone(game.rating)}`,
            children: t('library.card_rating', { value: game.rating }),
          })
        : null,
    ],
  })
}
