import { jsx, jsxs } from 'react/jsx-runtime'
import { barScale, sharePercent } from '../../lib/charts.js'

export function BarChart({ columns = 1, items, showShare = false }) {
  const rows = items ?? []
  const values = rows.map((item) => Number(item.value) || 0)
  const { bars } = barScale(values)
  const total = values.reduce((sum, value) => sum + value, 0)
  const grid = columns > 1
  const className = ['hg-chart', showShare ? 'hg-chart--share' : '', grid ? 'hg-chart--grid' : '']
    .filter(Boolean)
    .join(' ')

  return jsx('div', {
    className,
    role: 'list',
    style: grid
      ? {
          '--hg-cols': String(columns),
          '--hg-rows': String(Math.max(1, Math.ceil(rows.length / columns))),
        }
      : undefined,
    children: rows.map((item, index) => {
      const share = sharePercent(values[index], total)
      const title = showShare
        ? `${item.label}: ${item.value} (${share}%)`
        : `${item.label}: ${item.value}`
      return jsxs(
        'div',
        {
          className: 'hg-chart__row',
          role: 'listitem',
          title,
          children: [
            jsx('span', { className: 'hg-chart__label', children: item.label }),
            jsx('div', {
              className: 'hg-chart__track',
              children: jsx('div', {
                className: 'hg-chart__fill',
                style: {
                  width: `${Math.round(bars[index] * 100)}%`,
                  minWidth: values[index] ? '2px' : 0,
                  background: item.color,
                },
              }),
            }),
            jsx('span', { className: 'hg-chart__value hg-num', children: item.value }),
            showShare
              ? jsx('span', { className: 'hg-chart__share hg-num', children: `${share}%` })
              : null,
          ],
        },
        item.key ?? item.label,
      )
    }),
  })
}
