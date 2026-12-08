import { jsx, jsxs } from 'react/jsx-runtime'
import { barScale } from '../../lib/charts.js'

export function BarChart({ items }) {
  const { bars } = barScale(items.map((item) => item.value))
  return jsx('div', {
    className: 'hg-chart',
    children: items.map((item, index) =>
      jsxs(
        'div',
        {
          className: 'hg-chart__row',
          children: [
            jsx('span', {
              className: 'hg-chart__label',
              title: item.label,
              children: item.label,
            }),
            jsx('div', {
              className: 'hg-chart__track',
              children: jsx('div', {
                className: 'hg-chart__fill',
                style: { width: `${Math.round(bars[index] * 100)}%`, background: item.color },
              }),
            }),
            jsx('span', { className: 'hg-chart__value', children: item.value }),
          ],
        },
        item.key ?? item.label,
      ),
    ),
  })
}
