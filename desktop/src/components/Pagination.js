import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { PAGE_SIZES, pageLabel } from '../lib/filters.js'

export function Pagination({ limit, offset, onChange, t, total }) {
  const { from, to } = pageLabel(offset, limit, total)
  const prev = Math.max(0, offset - limit)
  const next = offset + limit

  return jsxs('div', {
    className: 'hg-pagination',
    children: [
      jsx('span', { children: t('library.page_size') }),
      jsxs(Select, {
        value: String(limit),
        onValueChange: (value) => onChange({ limit: Number(value), offset: 0 }),
        children: [
          jsx(SelectTrigger, {
            'aria-label': t('library.page_size'),
            children: jsx(SelectValue, {}),
          }),
          jsx(SelectContent, {
            children: PAGE_SIZES.map((size) =>
              jsx(SelectItem, { value: String(size), children: size }, size),
            ),
          }),
        ],
      }),
      jsx('span', { className: 'hg-pagination__spacer' }),
      jsx('span', { className: 'hg-num', children: t('library.results', { from, to, total }) }),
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
            onClick: () => onChange({ limit: limit + PAGE_SIZES[1], offset: 0 }),
            children: t('library.load_more'),
          })
        : null,
    ],
  })
}
