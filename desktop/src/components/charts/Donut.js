import { jsx, jsxs } from 'react/jsx-runtime'

const PALETTE = [
  'var(--ui-accent)',
  'var(--ui-blue)',
  'var(--ui-green)',
  'var(--ui-purple)',
  'var(--ui-orange)',
  'var(--ui-cyan)',
  'var(--ui-yellow)',
  'var(--ui-red)',
]

export function Donut({ labels, segments, size = 148 }) {
  const radius = 46
  const circumference = 2 * Math.PI * radius
  const total = segments.reduce((sum, item) => sum + item.count, 0)

  return jsxs('figure', {
    style: { display: 'flex', gap: '14px', alignItems: 'center', margin: 0, flexWrap: 'wrap' },
    children: [
      jsxs('svg', {
        width: size,
        height: size,
        viewBox: '0 0 120 120',
        role: 'img',
        'aria-label': labels.aria,
        children: [
          jsx('circle', {
            cx: 60,
            cy: 60,
            r: radius,
            fill: 'none',
            stroke: 'var(--ui-bg-tertiary)',
            strokeWidth: 14,
          }),
          ...segments.map((segment, index) =>
            jsx(
              'circle',
              {
                cx: 60,
                cy: 60,
                r: radius,
                fill: 'none',
                stroke: PALETTE[index % PALETTE.length],
                strokeWidth: 14,
                strokeDasharray: `${(segment.pct / 100) * circumference} ${circumference}`,
                strokeDashoffset: `${-(segment.offset / 100) * circumference}`,
                transform: 'rotate(-90 60 60)',
              },
              segment.id,
            ),
          ),
          jsx('text', {
            x: 60,
            y: 58,
            textAnchor: 'middle',
            fontSize: '16',
            fontWeight: '600',
            fill: 'var(--ui-text-primary)',
            children: total,
          }),
          jsx('text', {
            x: 60,
            y: 72,
            textAnchor: 'middle',
            fontSize: '8',
            fill: 'var(--ui-text-tertiary)',
            children: labels.total,
          }),
        ],
      }),
      jsx('figcaption', {
        style: { display: 'grid', gap: '3px', fontSize: '11px' },
        children: segments.map((segment, index) =>
          jsxs(
            'div',
            {
              style: { display: 'flex', alignItems: 'center', gap: '6px' },
              children: [
                jsx('span', {
                  style: {
                    width: '8px',
                    height: '8px',
                    borderRadius: '2px',
                    background: PALETTE[index % PALETTE.length],
                    flex: 'none',
                  },
                }),
                jsx('span', { children: labels.byId[segment.id] ?? segment.id }),
                jsx('span', {
                  style: { color: 'var(--ui-text-tertiary)' },
                  children: `${segment.count} · ${segment.pct}%`,
                }),
              ],
            },
            segment.id,
          ),
        ),
      }),
    ],
  })
}
