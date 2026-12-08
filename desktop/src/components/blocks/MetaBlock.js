import { jsx, jsxs } from 'react/jsx-runtime'
import { distributionBars } from '../../lib/blocks.js'

export function MetaBlock({ error, loading, meta, t }) {
  if (loading) return jsx(Skeleton, {})
  if (error) return jsx(Note, { text: t('errors.meta_unavailable') })
  if (!meta) return jsx(Note, { text: t('game.no_meta') })

  const distribution = distributionBars(meta)

  return jsxs('div', {
    style: { display: 'grid', gap: '8px' },
    children: [
      meta.community_rating
        ? jsx('div', {
            style: { fontSize: '13px' },
            children: t('game.community', {
              value: meta.community_rating,
              count: meta.rating_count ?? 0,
            }),
          })
        : null,
      meta.year
        ? jsx('div', { style: muted, children: t('game.year', { year: meta.year }) })
        : null,
      meta.plays
        ? jsx('div', { style: muted, children: t('game.plays', { count: meta.plays }) })
        : null,
      meta.genres?.length
        ? jsx('div', {
            style: { display: 'flex', gap: '4px', flexWrap: 'wrap' },
            children: meta.genres.map((genre) => jsx(Chip, { children: genre }, genre)),
          })
        : null,
      distribution.length ? jsx('div', { children: distribution.map(bar) }) : null,
    ],
  })
}

function bar(item, index) {
  return jsxs(
    'div',
    {
      style: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px' },
      children: [
        jsx('span', {
          style: { width: '18px', color: 'var(--ui-text-tertiary)' },
          children: item.label,
        }),
        jsx('div', {
          style: { flex: 1, height: '6px', borderRadius: '3px', background: 'var(--ui-bg-tertiary)' },
          children: jsx('div', {
            style: {
              width: `${Math.max(0, Math.min(100, item.share))}%`,
              height: '100%',
              borderRadius: '3px',
              background: 'var(--ui-accent)',
            },
          }),
        }),
        jsx('span', { style: { color: 'var(--ui-text-tertiary)' }, children: item.count }),
      ],
    },
    index,
  )
}

export function Skeleton() {
  return jsx('div', {
    style: { height: '64px', borderRadius: '6px', background: 'var(--ui-bg-tertiary)' },
  })
}

export function Note({ text }) {
  return jsx('p', {
    style: { margin: 0, fontSize: '12px', color: 'var(--ui-text-tertiary)' },
    children: text,
  })
}

export function Chip({ children }) {
  return jsx('span', {
    style: {
      padding: '1px 6px',
      borderRadius: '999px',
      border: '1px solid var(--ui-stroke-secondary)',
      fontSize: '11px',
      color: 'var(--ui-text-primary)',
    },
    children,
  })
}

const muted = { fontSize: '12px', color: 'var(--ui-text-tertiary)' }
