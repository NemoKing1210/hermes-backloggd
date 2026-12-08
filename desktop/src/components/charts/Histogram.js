import { jsx, jsxs } from 'react/jsx-runtime'
import { barScale } from '../../lib/charts.js'

const HEIGHT = 72

export function Histogram({ items, label }) {
  const { max } = barScale(items.map((item) => item.count))

  return jsx('figure', {
    className: 'hg-hist',
    role: 'img',
    'aria-label': label,
    children: items.map((item) =>
      jsxs(
        'div',
        {
          className: 'hg-hist__col',
          title: `${item.rating}: ${item.count}`,
          children: [
            jsx('div', {
              className: 'hg-hist__bar',
              style: {
                height: `${Math.round((item.count / max) * HEIGHT)}px`,
                minHeight: item.count ? '2px' : '0',
              },
            }),
            jsx('span', {
              className: 'hg-hist__tick',
              children: item.rating === 'unrated' ? '—' : item.rating,
            }),
          ],
        },
        item.rating,
      ),
    ),
  })
}
