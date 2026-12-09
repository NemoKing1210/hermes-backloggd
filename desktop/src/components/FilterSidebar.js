import { Codicon } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { NO_RATING, orderedSections } from '../lib/filters.js'

export function FilterSidebar({ config, filters, onChange, sections, t }) {
  const counts = new Map((sections ?? []).map((item) => [item.id, item.count]))
  const showCounts = config?.appearance?.showSectionCounts !== false

  return jsxs('div', {
    className: 'hg-sidebar',
    children: [
      jsx('div', {
        className: 'hg-rail__group',
        children: orderedSections(config, counts).map((id) => {
          const active = filters.section === id
          const count = counts.get(id) ?? 0
          return jsxs(
            'button',
            {
              type: 'button',
              'aria-pressed': active,
              className: 'hg-rail-row',
              onClick: () => onChange({ section: id }),
              children: [
                jsx('span', { children: t(`sections.${id}`) }),
                showCounts
                  ? jsx('span', { className: 'hg-rail-row__count', children: count })
                  : null,
              ],
            },
            id,
          )
        }),
      }),
      jsxs('div', {
        className: 'hg-rail__group',
        children: [
          jsx('div', { className: 'hg-label hg-rail__title', children: t('filters.rating') }),
          jsxs('div', {
            className: 'hg-pills',
            children: [
              ...Array.from({ length: 10 }, (_, index) => 10 - index).map((value) =>
                jsx(
                  'button',
                  {
                    type: 'button',
                    'aria-pressed': filters.rating === value,
                    className: 'hg-pill',
                    onClick: () => onChange({ rating: filters.rating === value ? null : value }),
                    children: value,
                  },
                  value,
                ),
              ),
              jsx('button', {
                type: 'button',
                'aria-pressed': filters.rating === NO_RATING,
                className: 'hg-pill',
                onClick: () =>
                  onChange({ rating: filters.rating === NO_RATING ? null : NO_RATING }),
                children: t('filters.no_rating'),
              }),
            ],
          }),
        ],
      }),
      jsxs('button', {
        type: 'button',
        'aria-pressed': filters.favorites,
        className: 'hg-rail-row',
        onClick: () => onChange({ favorites: !filters.favorites }),
        children: [
          jsx(Codicon, { name: 'star-full' }),
          jsx('span', { children: t('filters.favorites') }),
        ],
      }),
    ],
  })
}
