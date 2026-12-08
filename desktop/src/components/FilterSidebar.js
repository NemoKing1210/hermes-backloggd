import { Codicon } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { NO_RATING, SECTIONS } from '../lib/filters.js'

export function FilterSidebar({ filters, onChange, sections, t }) {
  const counts = new Map((sections ?? []).map((item) => [item.id, item.count]))

  return jsxs('nav', {
    'aria-label': t('a11y.filters'),
    style: { display: 'grid', gap: '14px', alignContent: 'start', padding: '4px 0' },
    children: [
      jsxs('div', {
        style: { display: 'grid', gap: '2px' },
        children: SECTIONS.map((id) => {
          const active = filters.section === id
          const count = counts.get(id) ?? 0
          return jsxs('button', {
            type: 'button',
            'aria-pressed': active,
            onClick: () => onChange({ section: id }),
            style: rowStyle(active),
            children: [
              jsx('span', { children: t(`sections.${id}`) }),
              jsx('span', {
                style: { color: 'var(--ui-text-tertiary)', fontSize: '11px' },
                children: count,
              }),
            ],
          })
        }),
      }),
      jsx('div', { style: sectionTitleStyle, children: t('filters.rating') }),
      jsxs('div', {
        style: { display: 'flex', flexWrap: 'wrap', gap: '4px' },
        children: [
          ...Array.from({ length: 10 }, (_, index) => 10 - index).map((value) =>
            jsx(
              'button',
              {
                type: 'button',
                'aria-pressed': filters.rating === value,
                onClick: () => onChange({ rating: filters.rating === value ? null : value }),
                style: pillStyle(filters.rating === value),
                children: value,
              },
              value,
            ),
          ),
          jsx('button', {
            type: 'button',
            'aria-pressed': filters.rating === NO_RATING,
            onClick: () => onChange({ rating: filters.rating === NO_RATING ? null : NO_RATING }),
            style: pillStyle(filters.rating === NO_RATING),
            children: t('filters.no_rating'),
          }),
        ],
      }),
      jsxs('button', {
        type: 'button',
        'aria-pressed': filters.favorites,
        onClick: () => onChange({ favorites: !filters.favorites }),
        style: rowStyle(filters.favorites),
        children: [
          jsx(Codicon, { name: 'star-full' }),
          jsx('span', { children: t('filters.favorites') }),
        ],
      }),
    ],
  })
}

const sectionTitleStyle = {
  fontSize: '11px',
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
  color: 'var(--ui-text-tertiary)',
}

function rowStyle(active) {
  return {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    padding: '4px 8px',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
    textAlign: 'left',
    fontSize: '12px',
    background: active ? 'var(--ui-row-active-background)' : 'transparent',
    color: 'var(--ui-text-primary)',
  }
}

function pillStyle(active) {
  return {
    minWidth: '26px',
    padding: '2px 6px',
    borderRadius: '4px',
    border: '1px solid var(--ui-stroke-secondary)',
    cursor: 'pointer',
    fontSize: '11px',
    background: active ? 'var(--ui-row-active-background)' : 'transparent',
    color: 'var(--ui-text-primary)',
  }
}
