import { jsx, jsxs } from 'react/jsx-runtime'

export function MetaBlock({ error, loading, meta, t }) {
  if (loading) return jsx(Skeleton, {})
  if (error) return jsx(Note, { text: t('errors.meta_unavailable') })
  if (!meta?.community_rating) return jsx(Note, { text: t('game.no_meta') })

  const distribution = Array.isArray(meta.distribution) ? meta.distribution : []

  return jsxs('div', {
    style: { display: 'grid', gap: '8px' },
    children: [
      jsx('div', {
        style: { fontSize: '13px' },
        children: t('game.community', {
          value: meta.community_rating,
          count: meta.rating_count ?? 0,
        }),
      }),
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
  const value = Number(item.count ?? item.value ?? 0)
  const share = Number(item.share ?? item.percent ?? 0)
  return jsxs(
    'div',
    {
      style: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px' },
      children: [
        jsx('span', {
          style: { width: '18px', color: 'var(--muted-foreground)' },
          children: item.rating ?? item.score ?? '',
        }),
        jsx('div', {
          style: { flex: 1, height: '6px', borderRadius: '3px', background: 'var(--muted)' },
          children: jsx('div', {
            style: {
              width: `${Math.max(0, Math.min(100, share))}%`,
              height: '100%',
              borderRadius: '3px',
              background: 'var(--primary)',
            },
          }),
        }),
        jsx('span', { style: { color: 'var(--muted-foreground)' }, children: value }),
      ],
    },
    index,
  )
}

export function Skeleton() {
  return jsx('div', {
    style: { height: '64px', borderRadius: '6px', background: 'var(--muted)' },
  })
}

export function Note({ text }) {
  return jsx('p', {
    style: { margin: 0, fontSize: '12px', color: 'var(--muted-foreground)' },
    children: text,
  })
}

export function Chip({ children }) {
  return jsx('span', {
    style: {
      padding: '1px 6px',
      borderRadius: '999px',
      border: '1px solid var(--border)',
      fontSize: '11px',
      color: 'var(--foreground)',
    },
    children,
  })
}

const muted = { fontSize: '12px', color: 'var(--muted-foreground)' }
