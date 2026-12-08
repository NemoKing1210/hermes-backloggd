import {
  Button,
  Codicon,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  SegmentedControl,
} from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { filterChips, sortOptions } from '../lib/filters.js'

export function Toolbar({ filters, onChange, onOpenFilters, onViewChange, t, total, view }) {
  const chips = filterChips(filters, t)
  const options = sortOptions()

  const clear = (key) => {
    if (key === 'section') onChange({ section: 'all' })
    if (key === 'rating') onChange({ rating: null })
    if (key === 'favorites') onChange({ favorites: false })
    if (key === 'q') onChange({ q: '' })
  }

  return jsxs('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      flexWrap: 'wrap',
      padding: '4px 0 10px',
    },
    children: [
      jsx(Button, {
        variant: 'ghost',
        size: 'xs',
        onClick: onOpenFilters,
        children: [jsx(Codicon, { name: 'filter' }), jsx('span', { children: t('filters.show') })],
      }),
      ...chips.map((chip) =>
        jsxs(
          'button',
          {
            type: 'button',
            onClick: () => clear(chip.key),
            style: chipStyle,
            children: [jsx('span', { children: chip.label }), jsx(Codicon, { name: 'close' })],
          },
          chip.key,
        ),
      ),
      chips.length
        ? jsx(Button, {
            variant: 'text',
            size: 'xs',
            onClick: () =>
              onChange({ section: 'all', rating: null, favorites: false, q: '', offset: 0 }),
            children: t('filters.clear'),
          })
        : null,
      jsx('div', { style: { flex: 1 } }),
      jsx('span', {
        style: { fontSize: '11px', color: 'var(--ui-text-tertiary)' },
        children: String(total ?? 0),
      }),
      jsx(DropdownMenu, {
        children: [
          jsx(DropdownMenuTrigger, {
            asChild: true,
            children: jsx(Button, {
              variant: 'secondary',
              size: 'xs',
              children: [
                jsx(Codicon, { name: 'sort-precedence' }),
                jsx('span', { children: t(`sort.${filters.sort}`) }),
              ],
            }),
          }),
          jsx(DropdownMenuContent, {
            align: 'end',
            children: options.map((option) =>
              jsx(
                DropdownMenuItem,
                {
                  onSelect: () => onChange({ sort: option.value, offset: 0 }),
                  children: t(option.labelKey),
                },
                option.value,
              ),
            ),
          }),
        ],
      }),
      jsx(SegmentedControl, {
        value: view,
        onChange: onViewChange,
        options: [
          { id: 'grid', label: t('library.view_grid') },
          { id: 'list', label: t('library.view_list') },
        ],
      }),
    ],
  })
}

const chipStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  padding: '2px 6px',
  borderRadius: '999px',
  border: '1px solid var(--ui-stroke-secondary)',
  background: 'var(--ui-bg-tertiary)',
  color: 'var(--ui-text-primary)',
  fontSize: '11px',
  cursor: 'pointer',
}
