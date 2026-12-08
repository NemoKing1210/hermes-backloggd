import { jsx, jsxs } from 'react/jsx-runtime'

export function StatTile({ hint, label, value }) {
  return jsxs('div', {
    style: {
      display: 'grid',
      gap: '2px',
      padding: '10px 12px',
      border: '1px solid var(--ui-stroke-secondary)',
      borderRadius: '6px',
      minWidth: '96px',
    },
    children: [
      jsx('span', {
        style: { fontSize: '11px', color: 'var(--ui-text-tertiary)' },
        children: label,
      }),
      jsx('span', {
        style: { fontSize: '20px', fontWeight: 600, lineHeight: 1.1 },
        children: value,
      }),
      hint
        ? jsx('span', {
            style: { fontSize: '10px', color: 'var(--ui-text-tertiary)' },
            children: hint,
          })
        : null,
    ],
  })
}
