import { Badge, Skeleton } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { distributionBars } from '../../lib/blocks.js'

export function MetaBlock({ error, loading, meta, showDistribution = true, showGenres = true, t }) {
  if (loading) return jsx(Skeleton, { style: { height: '64px' } })
  if (error) return jsx(Note, { text: t('errors.meta_unavailable') })
  if (!meta) return jsx(Note, { text: t('game.no_meta') })

  const distribution = distributionBars(meta)
  const head =
    meta.community_rating || meta.year || meta.plays
      ? jsxs('div', {
          className: 'hg-meta__head',
          children: [
            meta.community_rating
              ? jsx('span', {
                  className: 'hg-meta__rating',
                  children: t('game.community', {
                    value: meta.community_rating,
                    count: meta.rating_count ?? 0,
                  }),
                })
              : null,
            meta.year
              ? jsx('span', { className: 'hg-note', children: t('game.year', { year: meta.year }) })
              : null,
            meta.plays
              ? jsx('span', {
                  className: 'hg-note',
                  children: t('game.plays', { count: meta.plays }),
                })
              : null,
          ],
        })
      : null

  return jsxs('div', {
    className: 'hg-stack hg-stack--sm',
    children: [
      head,
      showGenres && meta.genres?.length
        ? jsx('div', {
            className: 'hg-chips',
            children: meta.genres.map((genre) =>
              jsx(Badge, { variant: 'outline', children: genre }, genre),
            ),
          })
        : null,
      showDistribution && distribution.length
        ? jsx('div', {
            className: 'hg-meta__distribution',
            children: distribution.map(bar),
          })
        : null,
    ],
  })
}

function bar(item, index) {
  const width = `${Math.max(0, Math.min(100, item.share))}%`
  return jsxs(
    'div',
    {
      className: 'hg-bar',
      children: [
        jsx('span', { className: 'hg-bar__label', children: item.label }),
        jsx('div', {
          className: 'hg-bar__track',
          children: jsx('div', { className: 'hg-bar__fill', style: { width } }),
        }),
        jsx('span', { className: 'hg-bar__value', children: item.count }),
      ],
    },
    index,
  )
}

export function Note({ text }) {
  return jsx('p', { className: 'hg-note', children: text })
}
