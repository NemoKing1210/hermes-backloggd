import { jsx, jsxs } from 'react/jsx-runtime'
import { barScale } from '../../lib/charts.js'

export function ColumnChart({ items, label, showValues = false }) {
  const rows = items ?? []
  const { max } = barScale(rows.map((item) => item.value))
  const summary = rows.map((item) => `${item.label}: ${item.value}`).join(', ')

  return jsx('figure', {
    className: `hg-columns${showValues ? ' hg-columns--values' : ''}`,
    role: 'img',
    'aria-label': label ? `${label}: ${summary}` : summary,
    children: jsx('div', {
      className: 'hg-columns__plot',
      style: { '--hg-cols': String(Math.max(1, rows.length)) },
      children: rows.map((item) => {
        const value = Number(item.value) || 0
        return jsxs(
          'div',
          {
            className: 'hg-columns__col',
            title: `${item.label}: ${value}`,
            children: [
              jsx('span', {
                className: `hg-columns__value hg-num${showValues ? ' hg-columns__value--static' : ''}`,
                'aria-hidden': 'true',
                children: value,
              }),
              jsx('div', {
                className: 'hg-columns__bar-area',
                children: jsx('div', {
                  className: 'hg-columns__bar',
                  style: {
                    height: `${Math.round((value / max) * 100)}%`,
                    minHeight: value ? '2px' : '0',
                    background: item.color,
                  },
                }),
              }),
              jsx('span', { className: 'hg-columns__tick', children: item.label }),
            ],
          },
          item.key ?? item.label,
        )
      }),
    }),
  })
}
