import { jsx, jsxs } from 'react/jsx-runtime'
import { barScale } from '../../lib/charts.js'

export function Histogram({ items, label }) {
  const values = items.map((item) => item.count)
  const { max } = barScale(values)
  const height = 72

  return jsx('figure', {
    style: { margin: 0 },
    children: jsxs('div', {
      style: {
        display: 'flex',
        alignItems: 'flex-end',
        gap: '4px',
        height: `${height + 18}px`,
        borderBottom: '1px solid var(--ui-stroke-secondary)',
        paddingBottom: '2px',
      },
      role: 'img',
      'aria-label': label,
      children: items.map((item) =>
        jsxs(
          'div',
          {
            style: { display: 'grid', gap: '2px', justifyItems: 'center', flex: 1 },
            children: [
              jsx('div', {
                title: `${item.rating}: ${item.count}`,
                style: {
                  width: '100%',
                  height: `${Math.round((item.count / max) * height)}px`,
                  minHeight: item.count ? '2px' : '0',
                  borderRadius: '2px 2px 0 0',
                  background: 'var(--ui-accent)',
                  opacity: 0.85,
                },
              }),
              jsx('span', {
                style: { fontSize: '9px', color: 'var(--ui-text-tertiary)' },
                children: item.rating === 'unrated' ? '—' : item.rating,
              }),
            ],
          },
          item.rating,
        ),
      ),
    }),
  })
}
