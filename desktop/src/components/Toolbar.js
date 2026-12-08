import {
  Button,
  Codicon,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  SearchField,
  SegmentedControl,
} from '@hermes/plugin-sdk'
import { useEffect, useRef } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { filterChips, sortOptions } from '../lib/filters.js'
import { shouldFocusSearch } from '../lib/keys.js'

export function Toolbar({
  filters,
  filtersPanel,
  libraryTotal,
  onChange,
  onSearch,
  search,
  t,
  total,
  view,
}) {
  const searchRef = useRef(null)
  const chips = filterChips(filters, t)

  useEffect(() => {
    const onKey = (event) => {
      if (!shouldFocusSearch(event)) return
      event.preventDefault()
      searchRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const options = sortOptions()

  const clear = (key) => {
    if (key === 'section') onChange({ section: 'all' })
    if (key === 'rating') onChange({ rating: null })
    if (key === 'favorites') onChange({ favorites: false })
    if (key === 'q') onChange({ q: '' })
  }

  return jsxs('div', {
    className: 'hg-toolbar',
    children: [
      jsx(SearchField, {
        containerClassName: 'hg-toolbar__search',
        inputRef: searchRef,
        placeholder: t('app.search'),
        value: search ?? '',
        onChange: onSearch,
        onClear: () => onSearch(''),
        'aria-label': t('app.search'),
      }),
      libraryTotal
        ? jsx('span', {
            className: 'hg-note hg-num',
            children: t('app.games_total', { count: libraryTotal }),
          })
        : null,
      ...chips.map((chip) =>
        jsxs(
          'button',
          {
            type: 'button',
            className: 'hg-chip',
            onClick: () => clear(chip.key),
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
      jsx('div', { className: 'hg-grow' }),
      jsx('span', { className: 'hg-note hg-num', children: String(total ?? 0) }),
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
        onChange: (next) => onChange({ view: next }),
        options: [
          { id: 'grid', label: t('library.view_grid') },
          { id: 'list', label: t('library.view_list') },
        ],
      }),
      jsxs(Popover, {
        children: [
          jsx(PopoverTrigger, {
            asChild: true,
            children: jsx(Button, {
              className: 'hg-library__filters',
              variant: 'secondary',
              size: 'xs',
              children: [jsx(Codicon, { name: 'filter' }), t('filters.show')],
            }),
          }),
          jsx(PopoverContent, {
            align: 'end',
            className: 'hg-filters-popover',
            children: filtersPanel,
          }),
        ],
      }),
    ],
  })
}
