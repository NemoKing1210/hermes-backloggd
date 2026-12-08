import { Badge, Codicon, EmptyState, usePluginI18n, useQuery } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { getApi } from '../api.js'
import { ErrorView } from '../components/ErrorView.js'
import { BarChart } from '../components/charts/BarChart.js'
import { Donut } from '../components/charts/Donut.js'
import { Histogram } from '../components/charts/Histogram.js'
import { StatTile } from '../components/charts/StatTile.js'
import { ID } from '../const.js'
import { donutSegments } from '../lib/charts.js'
import { makeT } from '../lib/ui.js'

export function StatsPage({ onOpenGame }) {
  const t = makeT(usePluginI18n(ID))
  const api = getApi()
  const stats = useQuery({
    queryKey: [ID, 'stats'],
    queryFn: () => api.stats(),
    staleTime: 30_000,
  })

  if (stats.error) {
    return jsx(ErrorView, {
      error: stats.error,
      onRetry: () => stats.refetch?.(),
      t,
      titleKey: 'stats.error_title',
    })
  }

  if (stats.isPending) {
    return jsx('div', {
      style: { padding: '32px 20px', color: 'var(--ui-text-tertiary)', fontSize: '12px' },
      children: t('app.loading'),
    })
  }

  const data = stats.data ?? {}
  const totals = data.totals ?? {}
  if (!totals.total) {
    return jsx('div', {
      style: { padding: '32px 20px' },
      children: jsx(EmptyState, {
        title: t('stats.empty'),
        description: t('stats.empty_body'),
        icon: jsx(Codicon, { name: 'graph' }),
      }),
    })
  }

  const dropped = (data.status_partition ?? []).find((item) => item.id === 'dropped')?.count ?? 0
  const segments = donutSegments(data.status_partition)
  const bandItems = [
    { key: 'high', label: t('stats.high'), value: data.rating_bands?.high ?? 0 },
    { key: 'mid', label: t('stats.mid'), value: data.rating_bands?.mid ?? 0 },
    { key: 'low', label: t('stats.low'), value: data.rating_bands?.low ?? 0 },
  ]

  return jsxs('div', {
    style: { display: 'grid', gap: '20px', padding: '0 20px 28px', maxWidth: '1000px' },
    children: [
      jsxs('div', {
        style: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
        children: [
          tile('stats.total', totals.total),
          tile('stats.rated', totals.rated, t('stats.unrated', { count: totals.unrated })),
          tile('stats.average', t('stats.avg_rating', { value: totals.average_rating ?? 0 })),
          tile('stats.favorites', totals.favorites),
          tile('stats.completed', totals.completed),
          tile('stats.dropped', dropped),
        ],
      }),
      section(
        'stats.partition',
        jsx(Donut, {
          segments,
          labels: {
            aria: t('stats.partition'),
            total: t('stats.partition_total'),
            byId: Object.fromEntries(
              (data.status_partition ?? []).map((item) => [item.id, t(`sections.${item.id}`)]),
            ),
          },
        }),
      ),
      section(
        'stats.bands',
        jsx(BarChart, {
          items: bandItems.map((item) => ({ key: item.key, label: item.label, value: item.value })),
        }),
      ),
      section(
        'stats.histogram',
        jsx(Histogram, { items: data.rating_histogram ?? [], label: t('stats.histogram') }),
      ),
      section(
        'stats.genres',
        jsxs('div', {
          style: { display: 'grid', gap: '8px' },
          children: [
            jsx(BarChart, {
              items: (data.genres ?? []).slice(0, 12).map((item) => ({
                key: item.name,
                label: item.name,
                value: item.count,
              })),
            }),
            jsx('div', {
              style: { fontSize: '11px', color: 'var(--ui-text-tertiary)' },
              children: t('stats.coverage', {
                count: data.coverage?.meta ?? 0,
                total: data.coverage?.total ?? totals.total,
              }),
            }),
          ],
        }),
      ),
      section('stats.series', seriesTable(data.series ?? [])),
      section('stats.top', topPodium(data.top_games ?? [])),
      section(
        'stats.recent',
        jsx('div', {
          style: { display: 'flex', gap: '4px', flexWrap: 'wrap' },
          children: (data.recent ?? []).map((game) =>
            jsx(Badge, { variant: 'outline', children: game.title }, game.slug),
          ),
        }),
      ),
      section(
        'stats.lengths',
        jsx(BarChart, {
          items: (data.lengths ?? []).map((item) => ({
            key: item.id,
            label: t(`stats.${item.id}`),
            value: item.count,
          })),
        }),
      ),
      section(
        'stats.years',
        jsx(BarChart, {
          items: (data.years ?? []).slice(0, 12).map((item) => ({
            key: String(item.year),
            label: String(item.year),
            value: item.count,
          })),
        }),
      ),
      data.dropped?.length
        ? section(
            'stats.dropped_title',
            jsx('div', {
              style: { display: 'flex', gap: '4px', flexWrap: 'wrap' },
              children: data.dropped.map((game) =>
                jsx(
                  'button',
                  {
                    type: 'button',
                    onClick: () =>
                      onOpenGame?.({ slug: game.slug, title: game.title, id: game.slug }),
                    style: {
                      border: '1px solid var(--ui-stroke-secondary)',
                      borderRadius: '4px',
                      background: 'transparent',
                      color: 'var(--ui-text-primary)',
                      fontSize: '11px',
                      padding: '2px 6px',
                      cursor: 'pointer',
                    },
                    children: game.title,
                  },
                  game.slug,
                ),
              ),
            }),
          )
        : null,
    ],
  })

  function tile(labelKey, value, hint) {
    return jsx(StatTile, { label: t(labelKey), value, hint }, labelKey)
  }

  function section(labelKey, children) {
    return jsxs(
      'section',
      {
        style: { display: 'grid', gap: '8px' },
        children: [
          jsx('h3', {
            style: {
              margin: 0,
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--ui-text-tertiary)',
            },
            children: t(labelKey),
          }),
          children,
        ],
      },
      labelKey,
    )
  }

  function seriesTable(rows) {
    if (!rows.length)
      return jsx('span', {
        style: { fontSize: '12px', color: 'var(--ui-text-tertiary)' },
        children: '—',
      })
    return jsx('div', {
      style: { display: 'grid', gap: '4px' },
      children: rows.slice(0, 12).map((row) =>
        jsxs(
          'div',
          {
            style: {
              display: 'grid',
              gridTemplateColumns: '1fr 48px 48px 60px',
              gap: '6px',
              fontSize: '12px',
              alignItems: 'center',
            },
            children: [
              jsx('span', {
                style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
                children: row.name,
              }),
              jsx('span', { style: { color: 'var(--ui-text-tertiary)' }, children: row.count }),
              jsx('span', { style: { color: 'var(--ui-text-tertiary)' }, children: row.completed }),
              jsx('span', {
                style: { color: 'var(--ui-text-tertiary)' },
                children: row.avg ? `${row.avg}/10` : '—',
              }),
            ],
          },
          row.name,
        ),
      ),
    })
  }

  function topPodium(games) {
    return jsx('div', {
      style: {
        display: 'grid',
        gap: '8px',
        gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
      },
      children: games.slice(0, 6).map((game) =>
        jsxs(
          'button',
          {
            type: 'button',
            onClick: () => onOpenGame?.(game),
            style: {
              display: 'grid',
              gap: '4px',
              border: '1px solid var(--ui-stroke-secondary)',
              borderRadius: '6px',
              background: 'transparent',
              color: 'var(--ui-text-primary)',
              padding: '6px',
              cursor: 'pointer',
              textAlign: 'left',
            },
            children: [
              game.cover
                ? jsx('img', {
                    src: game.cover,
                    alt: '',
                    loading: 'lazy',
                    style: {
                      width: '100%',
                      aspectRatio: '3 / 4',
                      objectFit: 'cover',
                      borderRadius: '4px',
                    },
                  })
                : null,
              jsx('span', {
                style: {
                  fontSize: '11px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                },
                children: game.title,
              }),
              jsx('span', {
                style: { fontSize: '11px', color: 'var(--ui-text-tertiary)' },
                children: t('library.card_rating', { value: game.rating }),
              }),
            ],
          },
          game.slug,
        ),
      ),
    })
  }
}
