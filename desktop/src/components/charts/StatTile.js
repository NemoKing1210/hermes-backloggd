import { jsx, jsxs } from 'react/jsx-runtime'

export function StatTile({ hint, label, value }) {
  return jsxs('div', {
    className: 'hg-tile',
    children: [
      jsx('span', { className: 'hg-tile__label', children: label }),
      jsx('span', { className: 'hg-tile__value', children: value }),
      hint ? jsx('span', { className: 'hg-tile__hint', children: hint }) : null,
    ],
  })
}
