import { jsx, jsxs } from 'react/jsx-runtime'
import { Note, Skeleton } from './MetaBlock.js'

const ROWS = [
  ['main', 'hltb.main'],
  ['main_extra', 'hltb.main_extra'],
  ['completionist', 'hltb.completionist'],
]

export function HltbBlock({ data, error, loading, t }) {
  if (loading) return jsx(Skeleton, {})
  if (error) return jsx(Note, { text: t('errors.hltb_unavailable') })
  if (!data || !data.main) return jsx(Note, { text: t('hltb.empty') })

  const max = Math.max(
    Number(data.main ?? 0),
    Number(data.main_extra ?? 0),
    Number(data.completionist ?? 0),
    1,
  )

  return jsxs('div', {
    style: { display: 'grid', gap: '8px' },
    children: [
      ...ROWS.map(([key, labelKey]) =>
        data[key]
          ? jsxs(
              'div',
              {
                style: { display: 'grid', gap: '3px' },
                children: [
                  jsxs('div', {
                    style: {
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '11px',
                    },
                    children: [
                      jsx('span', { children: t(labelKey) }),
                      jsx('span', {
                        style: { color: 'var(--ui-text-tertiary)' },
                        children: t('hltb.hours', { hours: data[key] }),
                      }),
                    ],
                  }),
                  jsx('svg', {
                    width: '100%',
                    height: '8',
                    role: 'img',
                    'aria-label': `${t(labelKey)}: ${data[key]} h`,
                    children: [
                      jsx('rect', {
                        x: 0,
                        y: 0,
                        width: '100%',
                        height: 8,
                        rx: 4,
                        fill: 'var(--ui-bg-tertiary)',
                      }),
                      jsx('rect', {
                        x: 0,
                        y: 0,
                        width: `${Math.round((Number(data[key]) / max) * 100)}%`,
                        height: 8,
                        rx: 4,
                        fill: 'var(--ui-accent)',
                      }),
                    ],
                  }),
                ],
              },
              key,
            )
          : null,
      ),
      data.matched
        ? jsx('div', {
            style: { fontSize: '11px', color: 'var(--ui-text-tertiary)' },
            children: `${data.matched} · ${Math.round((data.match ?? 0) * 100)}%`,
          })
        : null,
    ],
  })
}
