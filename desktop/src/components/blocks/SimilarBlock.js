import { Badge, Skeleton } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { signalChips, similarGroups } from '../../lib/blocks.js'
import { Note } from './MetaBlock.js'

export function SimilarBlock({ error, items, loading, onOpen, t }) {
  if (loading) return jsx(Skeleton, { style: { height: '96px' } })
  if (error) return jsx(Note, { text: t('errors.unknown') })
  if (!items?.length) return jsx(Note, { text: t('similar.empty') })

  const groups = similarGroups(items)

  return jsxs('div', {
    className: 'hg-stack hg-stack--sm',
    children: [group(t('similar.fresh'), groups.fresh), group(t('similar.played'), groups.played)],
  })

  function group(label, list) {
    if (!list.length) return null
    return jsxs('div', {
      className: 'hg-stack hg-stack--xs',
      children: [
        jsx('div', { className: 'hg-label', children: label }),
        ...list.map((item) =>
          jsxs(
            'button',
            {
              type: 'button',
              className: 'hg-choice',
              onClick: () => onOpen?.(item),
              children: [
                item.cover
                  ? jsx('img', {
                      src: item.cover,
                      alt: '',
                      loading: 'lazy',
                      className: 'hg-choice__cover',
                    })
                  : jsx('span', { className: 'hg-choice__cover' }),
                jsxs('span', {
                  className: 'hg-grow',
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
                jsx(Badge, {
                  variant: 'secondary',
                  children: t('similar.score', { score: item.score }),
                }),
              ],
            },
            item.slug,
          ),
        ),
      ],
    })
  }
}
