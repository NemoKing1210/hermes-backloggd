import { Badge, Skeleton } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { Cover } from '../Cover.js'
import { signalChips, similarGroups } from '../../lib/blocks.js'
import { Note } from './MetaBlock.js'

export function SimilarBlock({ error, items, loading, onOpen, showPlayed = true, t }) {
  if (loading) return jsx(Skeleton, { style: { height: '120px' } })
  if (error) return jsx(Note, { text: t('errors.unknown') })
  if (!items?.length) return jsx(Note, { text: t('similar.empty') })

  const groups = similarGroups(items)
  const played = showPlayed ? groups.played : []
  if (!groups.fresh.length && !played.length) return jsx(Note, { text: t('similar.empty') })

  return jsxs('div', {
    className: 'hg-stack hg-stack--sm',
    children: [group(t('similar.fresh'), groups.fresh), group(t('similar.played'), played)],
  })

  function group(label, list) {
    if (!list.length) return null
    return jsxs('div', {
      className: 'hg-stack hg-stack--xs hg-similar__group',
      children: [
        jsx('div', {
          className: 'hg-similar__group-head',
          children: [
            jsx('span', { className: 'hg-label', children: label }),
            jsx('span', { className: 'hg-similar__count hg-num', children: String(list.length) }),
          ],
        }),
        jsx('div', {
          className: 'hg-similar__grid',
          children: list.map((item) => card(item)),
        }),
      ],
    })
  }

  function card(item) {
    const chips = signalChips(item.signals, t)
    const genres = (item.genres ?? []).filter(Boolean).slice(0, 3)
    const topics = genres.length ? genres : (item.tags ?? []).filter(Boolean).slice(0, 3)
    const statuses = (item.statuses ?? []).filter(Boolean)
    return jsxs(
      'button',
      {
        type: 'button',
        className: 'hg-similar__card',
        onClick: () => onOpen?.(item),
        children: [
          jsx(Cover, {
            className: 'hg-similar__cover',
            fallbackClassName: 'hg-similar__cover',
            src: item.cover,
          }),
          jsxs('span', {
            className: 'hg-similar__body',
            children: [
              jsxs('span', {
                className: 'hg-similar__head',
                children: [
                  jsx('span', { className: 'hg-similar__title', children: item.title }),
                  jsx('span', {
                    className: 'hg-similar__score',
                    children: jsx(Badge, {
                      variant: 'secondary',
                      children: t('similar.score', { score: item.score }),
                    }),
                  }),
                ],
              }),
              jsxs('span', {
                className: 'hg-similar__meta',
                children: [
                  item.rating !== null && item.rating !== undefined
                    ? jsx(Badge, {
                        variant: 'outline',
                        children: t('library.card_rating', { value: item.rating }),
                      })
                    : null,
                  item.year
                    ? jsx(Badge, {
                        variant: 'outline',
                        children: t('game.year', { year: item.year }),
                      })
                    : null,
                  item.favorite
                    ? jsx(Badge, { variant: 'secondary', children: t('library.favorite') })
                    : null,
                  ...statuses
                    .slice(0, 2)
                    .map((status) =>
                      jsx(Badge, { variant: 'outline', children: t(`status.${status}`) }, status),
                    ),
                ],
              }),
              topics.length
                ? jsx('span', {
                    className: 'hg-similar__genres',
                    title: topics.join(' · '),
                    children: topics.join(' · '),
                  })
                : null,
              chips.length
                ? jsxs('span', {
                    className: 'hg-chips hg-similar__chips',
                    children: chips.map((chip) =>
                      jsx(Badge, { variant: 'outline', children: chip }, chip),
                    ),
                  })
                : null,
            ],
          }),
        ],
      },
      item.slug,
    )
  }
}
