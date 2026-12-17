import { Codicon } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { NO_RATING, orderedSections } from '../lib/filters.js'

export function FilterSidebar({ config, filters, onChange, sections, summary, t }) {
  const counts = new Map((sections ?? []).map((item) => [item.id, item.count]))
  const showCounts = config?.appearance?.showSectionCounts !== false
  const total = Number(summary?.total) || 0
  const completed = Number(summary?.completed) || 0
  const playing = Number(summary?.playing) || 0
  const favoritesCount = Number(summary?.favorites) || 0
  const average = Number(summary?.average)
  const donePct = total ? Math.min(100, Math.round((completed / total) * 100)) : 0
  const playingPct = total ? Math.min(100 - donePct, Math.round((playing / total) * 100)) : 0
  const favoritesActive = Boolean(filters.favorites || filters.section === 'favorites')

  return jsxs('div', {
    className: 'hg-sidebar',
    children: [
      total
        ? jsxs('div', {
            className: 'hg-rail-card',
            children: [
              jsx('span', {
                className: 'hg-rail-card__kicker',
                children: t('library.collection'),
              }),
              jsxs('span', {
                className: 'hg-rail-card__big',
                children: [String(total), jsx('small', { children: t('library.in_collection') })],
              }),
              jsx('div', {
                className: 'hg-rail-progress',
                'aria-hidden': 'true',
                children: [
                  donePct
                    ? jsx('span', {
                        className: 'hg-rail-progress__done',
                        style: { width: `${donePct}%` },
                      })
                    : null,
                  playingPct
                    ? jsx('span', {
                        className: 'hg-rail-progress__playing',
                        style: { width: `${playingPct}%` },
                      })
                    : null,
                ],
              }),
              jsxs('div', {
                className: 'hg-rail-card__stats',
                children: [
                  jsxs('span', {
                    children: [jsx('b', { children: completed }), ' ', t('stats.completed')],
                  }),
                  jsxs('span', {
                    children: [
                      jsx('b', {
                        children:
                          Number.isFinite(average) && average > 0 ? average.toFixed(1) : '—',
                      }),
                      ' ',
                      t('stats.average'),
                    ],
                  }),
                ],
              }),
            ],
          })
        : null,
      jsxs('div', {
        className: 'hg-rail__group',
        children: [
          jsx('div', { className: 'hg-rail__heading', children: t('library.sections') }),
          ...orderedSections(config, counts)
            .filter((id) => id !== 'favorites')
            .map((id) => {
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
                    jsx('span', {
                      className: `hg-rail-dot hg-rail-dot--${id}`,
                      'aria-hidden': 'true',
                    }),
                    jsx('span', {
                      className: 'hg-rail-row__label',
                      children: t(`sections.${id}`),
                    }),
                    showCounts
                      ? jsx('span', { className: 'hg-rail-row__count', children: count })
                      : null,
                  ],
                },
                id,
              )
            }),
        ],
      }),
      jsxs('div', {
        className: 'hg-rail__group',
        children: [
          jsx('div', { className: 'hg-rail__heading', children: t('filters.rating') }),
          jsxs('div', {
            className: 'hg-rating-grid',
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
                className: 'hg-pill hg-pill--wide',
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
        'aria-pressed': favoritesActive,
        className: 'hg-rail-row hg-rail-row--fav',
        onClick: () =>
          onChange(
            favoritesActive
              ? {
                  favorites: false,
                  section: filters.section === 'favorites' ? 'all' : filters.section,
                }
              : { favorites: true },
          ),
        children: [
          jsx(Codicon, { name: 'star-full', className: 'hg-rail-row__star' }),
          jsx('span', { className: 'hg-rail-row__label', children: t('sections.favorites') }),
          showCounts && favoritesCount
            ? jsx('span', { className: 'hg-rail-row__count', children: favoritesCount })
            : null,
        ],
      }),
    ],
  })
}
