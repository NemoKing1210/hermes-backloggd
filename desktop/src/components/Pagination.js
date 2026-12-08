import { Button } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { PAGE_SIZES, pageLabel } from '../lib/filters.js'

export function Pagination({ limit, offset, onChange, t, total }) {
  const { from, to } = pageLabel(offset, limit, total)
  const prev = Math.max(0, offset - limit)
  const next = offset + limit

  return jsxs('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      flexWrap: 'wrap',
      padding: '14px 0 4px',
    },
    children: [
      jsxs('span', {
        style: { fontSize: '11px', color: 'var(--ui-text-tertiary)' },
        children: [t('library.page_size'), ' '],
      }),
      jsx('select', {
        value: limit,
        'aria-label': t('library.page_size'),
        onChange: (event) => onChange({ limit: Number(event.target.value), offset: 0 }),
        style: selectStyle,
        children: PAGE_SIZES.map((size) => jsx('option', { value: size, children: size }, size)),
      }),
      jsx('div', { style: { flex: 1 } }),
      jsx('span', {
        style: { fontSize: '11px', color: 'var(--ui-text-tertiary)' },
        children: t('library.results', { from, to, total }),
      }),
      jsx(Button, {
        variant: 'secondary',
        size: 'xs',
        disabled: offset <= 0,
        onClick: () => onChange({ offset: prev }),
        children: t('library.prev'),
      }),
      jsx(Button, {
        variant: 'secondary',
        size: 'xs',
        disabled: next >= total,
        onClick: () => onChange({ offset: next }),
        children: t('library.next'),
      }),
      next < total
        ? jsx(Button, {
            variant: 'ghost',
            size: 'xs',
            onClick: () => onChange({ limit: limit + PAGE_SIZES[0], offset: 0 }),
            children: t('library.load_more'),
          })
        : null,
    ],
  })
}

const selectStyle = {
  background: 'transparent',
  border: '1px solid var(--ui-stroke-secondary)',
  borderRadius: '4px',
  color: 'var(--ui-text-primary)',
  fontSize: '11px',
  padding: '2px 4px',
}
