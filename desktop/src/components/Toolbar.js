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
} from '@hermes/plugin-sdk'
import { useEffect, useRef } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { filterChips, sortOptions } from '../lib/filters.js'
import { shouldFocusSearch } from '../lib/keys.js'

export function Toolbar({ filters, filtersPanel, onChange, onSearch, search, subtitle, t, view }) {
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
    className: 'hg-library-head',
    children: [
      jsxs('div', {
        className: 'hg-library-head__row',
        children: [
          jsxs('div', {
            className: 'hg-library-head__titles',
            children: [
              jsx('h1', {
                className: 'hg-library-head__title',
                children: t('app.tab_library'),
              }),
              subtitle
                ? jsx('p', {
                    className: 'hg-library-head__subtitle',
                    children: subtitle,
                  })
                : null,
            ],
          }),
          jsxs('div', {
            className: 'hg-library-head__tools',
            children: [
              jsx(SearchField, {
                containerClassName: 'hg-library-head__search',
                inputRef: searchRef,
                placeholder: t('app.search'),
                value: search ?? '',
                onChange: onSearch,
                onClear: () => onSearch(''),
                'aria-label': t('app.search'),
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
              jsx('div', {
                className: 'hg-viewtoggle',
                role: 'group',
                children: [
                  jsx(
                    'button',
                    {
                      type: 'button',
                      'aria-pressed': view === 'grid',
                      'aria-label': t('library.view_grid'),
                      title: t('library.view_grid'),
                      className: `hg-viewtoggle__btn${view === 'grid' ? ' is-active' : ''}`,
                      onClick: () => onChange({ view: 'grid' }),
                      children: jsx('svg', {
                        width: 12,
                        height: 12,
                        viewBox: '0 0 16 16',
                        fill: 'currentColor',
                        'aria-hidden': 'true',
                        children: jsx('path', {
                          d: 'M2 2h5v5H2V2Zm7 0h5v5H9V2ZM2 9h5v5H2V9Zm7 0h5v5H9V9Z',
                        }),
                      }),
                    },
                    'grid',
                  ),
                  jsx(
                    'button',
                    {
                      type: 'button',
                      'aria-pressed': view === 'list',
                      'aria-label': t('library.view_list'),
                      title: t('library.view_list'),
                      className: `hg-viewtoggle__btn${view === 'list' ? ' is-active' : ''}`,
                      onClick: () => onChange({ view: 'list' }),
                      children: jsx('svg', {
                        width: 12,
                        height: 12,
                        viewBox: '0 0 16 16',
                        fill: 'none',
                        stroke: 'currentColor',
                        strokeWidth: 1.6,
                        strokeLinecap: 'round',
                        'aria-hidden': 'true',
                        children: jsx('path', {
                          d: 'M5 4h9M5 8h9M5 12h9M2.5 4h.01M2.5 8h.01M2.5 12h.01',
                        }),
                      }),
                    },
                    'list',
                  ),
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
          }),
        ],
      }),
      chips.length
        ? jsxs('div', {
            className: 'hg-library-head__chips',
            children: [
              ...chips.map((chip) =>
                jsxs(
                  'button',
                  {
                    type: 'button',
                    className: 'hg-chip',
                    onClick: () => clear(chip.key),
                    children: [
                      jsx('span', { children: chip.label }),
                      jsx(Codicon, { name: 'close' }),
                    ],
                  },
                  chip.key,
                ),
              ),
              jsx(Button, {
                variant: 'text',
                size: 'xs',
                onClick: () =>
                  onChange({ section: 'all', rating: null, favorites: false, q: '', offset: 0 }),
                children: t('filters.clear'),
              }),
            ],
          })
        : null,
    ],
  })
}
