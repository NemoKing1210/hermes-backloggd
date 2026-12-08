import { Skeleton } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { Note } from './MetaBlock.js'

const ROWS = [
  ['main', 'hltb.main'],
  ['main_extra', 'hltb.main_extra'],
  ['completionist', 'hltb.completionist'],
]

export function HltbBlock({ data, error, loading, t }) {
  if (loading) return jsx(Skeleton, { style: { height: '64px' } })
  if (error) return jsx(Note, { text: t('errors.hltb_unavailable') })
  if (!data || !data.main) return jsx(Note, { text: t('hltb.empty') })

  const max = Math.max(
    Number(data.main ?? 0),
    Number(data.main_extra ?? 0),
    Number(data.completionist ?? 0),
    1,
  )

  return jsxs('div', {
    className: 'hg-stack hg-stack--sm',
    children: [
      ...ROWS.map(([key, labelKey]) =>
        data[key]
          ? jsxs(
              'div',
              {
                className: 'hg-duration',
                children: [
                  jsxs('div', {
                    className: 'hg-duration__head',
                    children: [
                      jsx('span', { children: t(labelKey) }),
                      jsx('span', {
                        className: 'hg-num',
                        children: t('hltb.hours', { hours: data[key] }),
                      }),
                    ],
                  }),
                  jsx('div', {
                    className: 'hg-bar__track',
                    role: 'img',
                    'aria-label': `${t(labelKey)}: ${data[key]} h`,
                    children: jsx('div', {
                      className: 'hg-bar__fill',
                      style: { width: `${Math.round((Number(data[key]) / max) * 100)}%` },
                    }),
                  }),
                ],
              },
              key,
            )
          : null,
      ),
      data.matched
        ? jsx('div', {
            className: 'hg-note',
            children: `${data.matched} · ${Math.round((data.match ?? 0) * 100)}%`,
          })
        : null,
    ],
  })
}
