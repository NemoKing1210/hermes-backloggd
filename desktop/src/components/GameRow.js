import { Badge, Codicon, host } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'

export function GameRow({ game, meta, onOpen, t }) {
  const community = meta?.[game.slug]?.community_rating
  const open = () => (onOpen ? onOpen(game) : host.openExternal(game.url))
  const status = game.statuses?.[0]

  return jsxs('div', {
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
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '6px 8px',
      borderRadius: '6px',
      cursor: 'pointer',
      border: '1px solid transparent',
    },
    children: [
      game.cover
        ? jsx('img', {
            src: game.cover,
            alt: '',
            loading: 'lazy',
            style: {
              width: '36px',
              height: '48px',
              objectFit: 'cover',
              borderRadius: '4px',
              background: 'var(--ui-bg-tertiary)',
              flex: 'none',
            },
          })
        : jsx('div', {
            style: {
              width: '36px',
              height: '48px',
              borderRadius: '4px',
              background: 'var(--ui-bg-tertiary)',
              flex: 'none',
            },
          }),
      jsxs('div', {
        style: { display: 'grid', gap: '2px', minWidth: 0, flex: 1 },
        children: [
          jsxs('div', {
            style: { display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 },
            children: [
              jsx('span', {
                style: {
                  fontSize: '13px',
                  fontWeight: 500,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                },
                children: game.title,
              }),
              game.favorite
                ? jsx(Codicon, { name: 'star-full', title: t('library.favorite') })
                : null,
            ],
          }),
          jsxs('div', {
            style: { display: 'flex', gap: '4px', flexWrap: 'wrap' },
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
            style: { fontSize: '12px', fontWeight: 600, color: 'var(--ui-text-tertiary)' },
            children: t('library.card_rating', { value: game.rating }),
          })
        : null,
    ],
  })
}
