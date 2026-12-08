import { jsx, jsxs } from 'react/jsx-runtime'
import { barScale } from '../../lib/charts.js'

export function BarChart({ items }) {
  const { bars } = barScale(items.map((item) => item.value))
  return jsx('div', {
    style: { display: 'grid', gap: '5px' },
    children: items.map((item, index) =>
      jsxs(
        'div',
        {
          style: {
            display: 'grid',
            gridTemplateColumns: '110px 1fr 34px',
            gap: '6px',
            alignItems: 'center',
          },
          children: [
            jsx('span', {
              style: {
                fontSize: '11px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              },
              title: item.label,
              children: item.label,
            }),
            jsx('div', {
              style: { height: '8px', borderRadius: '4px', background: 'var(--ui-bg-tertiary)' },
              children: jsx('div', {
                style: {
                  width: `${Math.round(bars[index] * 100)}%`,
                  height: '100%',
                  borderRadius: '4px',
                  background: item.color ?? 'var(--ui-accent)',
                },
              }),
            }),
            jsx('span', {
              style: { fontSize: '11px', color: 'var(--ui-text-tertiary)', textAlign: 'right' },
              children: item.value,
            }),
          ],
        },
        item.key ?? item.label,
      ),
    ),
  })
}
