import { Badge, Skeleton } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { Cover } from '../Cover.js'
import { signalChips, similarGroups } from '../../lib/blocks.js'
import { Note } from './MetaBlock.js'

export function SimilarBlock({ error, items, loading, onOpen, showPlayed = true, t }) {
  if (loading) return jsx(Skeleton, { style: { height: '96px' } })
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
        jsx('div', { className: 'hg-label', children: label }),
        jsx('div', {
          className: 'hg-similar__grid',
          children: list.map((item) =>
            jsxs(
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
                    className: 'hg-grow hg-stack hg-stack--xs',
                    children: [
                      jsx('span', { className: 'hg-choice__title', children: item.title }),
                      jsxs('span', {
                        className: 'hg-chips',
                        children: signalChips(item.signals, t).map((chip) =>
                          jsx(Badge, { variant: 'outline', children: chip }, chip),
                        ),
                      }),
                    ],
                  }),
                  jsx('span', {
                    className: 'hg-similar__score',
                    children: jsx(Badge, {
                      variant: 'secondary',
                      children: t('similar.score', { score: item.score }),
                    }),
                  }),
                ],
              },
              item.slug,
            ),
          ),
        }),
      ],
    })
  }
}
