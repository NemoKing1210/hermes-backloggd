import { Skeleton } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { hltbCells } from '../../lib/hltb.js'
import { Note } from './MetaBlock.js'

export function HltbBlock({ data, error, loading, t }) {
  if (loading) return jsx(Skeleton, { style: { height: '64px' } })
  if (error) return jsx(Note, { text: t('errors.hltb_unavailable') })
  if (!data || !data.main) return jsx(Note, { text: t('hltb.empty') })

  const cells = hltbCells(data)

  return jsxs('div', {
    className: 'hg-stack hg-stack--sm',
    children: [
      jsx('div', {
        className: 'hg-stats',
        children: cells.map((cell) =>
          jsxs(
            'div',
            {
              className: 'hg-metric',
              children: [
                jsx('span', {
                  className: 'hg-metric__value',
                  children: t('hltb.hours', { hours: cell.hours }),
                }),
                jsx('span', { className: 'hg-metric__label', children: t(cell.labelKey) }),
              ],
            },
            cell.key,
          ),
        ),
      }),
      data.matched
        ? jsx('div', {
            className: 'hg-note',
            children: `${data.matched} · ${Math.round((data.match ?? 0) * 100)}%`,
          })
        : null,
    ],
  })
}
