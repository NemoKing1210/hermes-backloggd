import { Badge, Codicon, host } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'

function statusLabel(game, t) {
  const first = game.statuses?.[0]
  return first ? t(`status.${first}`) : null
}

export function GameCard({ game, meta, onOpen, t }) {
  const community = meta?.[game.slug]?.community_rating
  const open = () => (onOpen ? onOpen(game) : host.openExternal(game.url))

  return jsxs('article', {
    onClick: open,
    onKeyDown: (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        open()
      }
    },
    role: 'button',
    tabIndex: 0,
    title: game.title,
    style: {
      display: 'grid',
      gap: '6px',
      cursor: 'pointer',
      outlineOffset: '2px',
      minWidth: 0,
    },
    children: [
      jsxs('div', {
        style: {
          position: 'relative',
          aspectRatio: '3 / 4',
          borderRadius: '6px',
          overflow: 'hidden',
          background: 'var(--ui-bg-tertiary)',
          border: '1px solid var(--ui-stroke-secondary)',
        },
        children: [
          game.cover
            ? jsx('img', {
                src: game.cover,
                alt: '',
                loading: 'lazy',
                style: { width: '100%', height: '100%', objectFit: 'cover' },
              })
            : jsx('div', {
                style: {
                  display: 'grid',
                  placeItems: 'center',
                  height: '100%',
                  color: 'var(--ui-text-tertiary)',
                  fontSize: '11px',
                  padding: '8px',
                  textAlign: 'center',
                },
                children: game.title,
              }),
          game.favorite
            ? jsx(Codicon, {
                name: 'star-full',
                title: t('library.favorite'),
                style: {
                  position: 'absolute',
                  top: '6px',
                  right: '6px',
                  color: 'var(--ui-yellow)',
                  filter: 'drop-shadow(0 1px 2px var(--shadow-sm))',
                },
              })
            : null,
          game.rating !== null && game.rating !== undefined
            ? jsx('span', {
                style: {
                  position: 'absolute',
                  left: '6px',
                  bottom: '6px',
                  padding: '1px 6px',
                  borderRadius: '999px',
                  fontSize: '11px',
                  fontWeight: 600,
                  background: 'var(--ui-bg-tertiary)',
                  color: 'var(--ui-text-primary)',
                },
                children: t('library.card_rating', { value: game.rating }),
              })
            : null,
        ],
      }),
      jsx('div', {
        style: {
          fontSize: '12px',
          fontWeight: 500,
          lineHeight: '1.3',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        },
        children: game.title,
      }),
      jsxs('div', {
        style: { display: 'flex', gap: '4px', flexWrap: 'wrap', alignItems: 'center' },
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
    style: { display: 'grid', gap: '6px' },
    children: [
      jsx('div', {
        style: {
          aspectRatio: '3 / 4',
          borderRadius: '6px',
          background: 'var(--ui-bg-tertiary)',
          animation: 'pulse 1.6s ease-in-out infinite',
        },
      }),
      jsx('div', {
        style: { height: '12px', width: '80%', borderRadius: '3px', background: 'var(--ui-bg-tertiary)' },
      }),
    ],
  })
}
