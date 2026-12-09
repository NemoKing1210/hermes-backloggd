import { EmptyState, Skeleton, usePluginI18n, useQuery } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { Cover } from '../components/Cover.js'
import { getApi } from '../api.js'
import { ErrorView } from '../components/ErrorView.js'
import { BarChart } from '../components/charts/BarChart.js'
import { Donut } from '../components/charts/Donut.js'
import { Histogram } from '../components/charts/Histogram.js'
import { StatTile } from '../components/charts/StatTile.js'
import { ID } from '../const.js'
import { donutSegments } from '../lib/charts.js'
import { statLimits, visibleStatCards } from '../lib/stats.js'
import { makeT } from '../lib/ui.js'

const BANDS = [
  { key: 'high', labelKey: 'stats.high', color: 'var(--ui-green)' },
  { key: 'mid', labelKey: 'stats.mid', color: 'var(--ui-yellow)' },
  { key: 'low', labelKey: 'stats.low', color: 'var(--ui-red)' },
]

export function StatsPage({ config, onOpenGame }) {
  const t = makeT(usePluginI18n(ID))
  const api = getApi()
  const stats = useQuery({
    queryKey: [ID, 'stats'],
    queryFn: () => api.stats(),
    staleTime: 30_000,
  })
  const visible = new Set(visibleStatCards(config))
  const limits = statLimits(config)

  if (stats.error) {
    return jsx('div', {
      className: 'hg-scroll',
      children: jsx('div', {
        className: 'hg-content',
        children: jsx(ErrorView, {
          error: stats.error,
          onRetry: () => stats.refetch?.(),
          t,
          titleKey: 'stats.error_title',
        }),
      }),
    })
  }

  if (stats.isPending) return skeleton()

  if (visible.size === 0) {
    return jsx('div', {
      className: 'hg-scroll',
      children: jsx('div', {
        className: 'hg-content',
        children: jsx('div', {
          className: 'hg-empty',
          children: jsx(EmptyState, {
            title: t('stats.all_hidden'),
          }),
        }),
      }),
    })
  }

  const data = stats.data ?? {}
  const totals = data.totals ?? {}
  if (!totals.total) {
    return jsx('div', {
      className: 'hg-scroll',
      children: jsx('div', {
        className: 'hg-content',
        children: jsx('div', {
          className: 'hg-empty',
          children: jsx(EmptyState, {
            title: t('stats.empty'),
            description: t('stats.empty_body'),
          }),
        }),
      }),
    })
  }

  const dropped = (data.status_partition ?? []).find((item) => item.id === 'dropped')?.count ?? 0
  const segments = donutSegments(data.status_partition)

  const charts = []
  if (visible.has('partition')) {
    charts.push(
      card(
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
    )
  }
  if (visible.has('bands')) {
    charts.push(
      card(
        'stats.bands',
        jsx(BarChart, {
          items: BANDS.map((band) => ({
            key: band.key,
            label: t(band.labelKey),
            value: data.rating_bands?.[band.key] ?? 0,
            color: band.color,
          })),
        }),
      ),
    )
  }
  if (visible.has('histogram')) {
    charts.push(
      card(
        'stats.histogram',
        jsx(Histogram, { items: data.rating_histogram ?? [], label: t('stats.histogram') }),
      ),
    )
  }
  if (visible.has('genres')) {
    charts.push(
      card(
        'stats.genres',
        jsxs('div', {
          className: 'hg-stack hg-stack--sm',
          children: [
            jsx(BarChart, {
              items: (data.genres ?? []).slice(0, limits.genres).map((item) => ({
                key: item.name,
                label: item.name,
                value: item.count,
              })),
            }),
            jsx('p', {
              className: 'hg-note',
              children: t('stats.coverage', {
                count: data.coverage?.meta ?? 0,
                total: data.coverage?.total ?? totals.total,
              }),
            }),
          ],
        }),
      ),
    )
  }
  if (visible.has('lengths')) {
    charts.push(
      card(
        'stats.lengths',
        jsx(BarChart, {
          items: (data.lengths ?? []).map((item) => ({
            key: item.id,
            label: t(`stats.${item.id}`),
            value: item.count,
          })),
        }),
      ),
    )
  }
  if (visible.has('years')) {
    charts.push(
      card(
        'stats.years',
        jsx(BarChart, {
          items: (data.years ?? []).slice(0, limits.years).map((item) => ({
            key: String(item.year),
            label: String(item.year),
            value: item.count,
          })),
        }),
      ),
    )
  }

  return jsx('div', {
    className: 'hg-scroll',
    children: jsxs('div', {
      className: 'hg-content hg-stack',
      children: [
        visible.has('tiles')
          ? jsxs('div', {
              className: 'hg-tiles',
              children: [
                tile('stats.total', totals.total),
                tile('stats.rated', totals.rated, t('stats.unrated', { count: totals.unrated })),
                tile('stats.average', t('stats.avg_rating', { value: totals.average_rating ?? 0 })),
                tile('stats.favorites', totals.favorites),
                tile('stats.completed', totals.completed),
                tile('stats.dropped', dropped),
              ],
            })
          : null,
        charts.length ? jsx('div', { className: 'hg-charts', children: charts }) : null,
        visible.has('series')
          ? section('stats.series', seriesTable(data.series ?? [], limits.series))
          : null,
        visible.has('top')
          ? section('stats.top', topPodium(data.top_games ?? [], limits.top))
          : null,
        visible.has('recent')
          ? section(
              'stats.recent',
              jsx('div', {
                className: 'hg-chips',
                children: (data.recent ?? []).map((game) =>
                  jsx(
                    'button',
                    {
                      type: 'button',
                      className: 'hg-pill',
                      onClick: () =>
                        onOpenGame?.({ slug: game.slug, title: game.title, id: game.slug }),
                      children: game.title,
                    },
                    game.slug,
                  ),
                ),
              }),
            )
          : null,
        visible.has('dropped') && data.dropped?.length
          ? section(
              'stats.dropped_title',
              jsx('div', {
                className: 'hg-chips',
                children: data.dropped.map((game) =>
                  jsx(
                    'button',
                    {
                      type: 'button',
                      className: 'hg-pill',
                      onClick: () =>
                        onOpenGame?.({ slug: game.slug, title: game.title, id: game.slug }),
                      children: game.title,
                    },
                    game.slug,
                  ),
                ),
              }),
            )
          : null,
      ],
    }),
  })

  function tile(labelKey, value, hint) {
    return jsx(StatTile, { label: t(labelKey), value, hint }, labelKey)
  }

  function card(labelKey, children) {
    return jsxs(
      'section',
      {
        className: 'hg-section hg-chart-card',
        children: [jsx('h3', { className: 'hg-label', children: t(labelKey) }), children],
      },
      labelKey,
    )
  }

  function section(labelKey, children) {
    return jsxs(
      'section',
      {
        className: 'hg-section',
        children: [
          jsx('h3', { className: 'hg-label', children: t(labelKey) }),
          jsx('div', { className: 'hg-panel', children }),
        ],
      },
      labelKey,
    )
  }

  function seriesTable(rows, limit) {
    if (!rows.length) return jsx('p', { className: 'hg-note', children: '—' })
    return jsxs('div', {
      className: 'hg-table hg-table--series',
      children: [
        jsxs('div', {
          className: 'hg-table__row hg-table__head',
          children: [
            jsx('span', {}),
            jsx('span', { className: 'hg-table__num', children: t('stats.series_count') }),
            jsx('span', { className: 'hg-table__num', children: t('stats.series_completed') }),
            jsx('span', { className: 'hg-table__num', children: t('stats.series_avg') }),
            jsx('span', { children: t('stats.series_best') }),
          ],
        }),
        ...rows.slice(0, limit).map((row) =>
          jsxs(
            'div',
            {
              className: 'hg-table__row',
              children: [
                jsx('span', { className: 'hg-table__name', title: row.name, children: row.name }),
                jsx('span', { className: 'hg-table__num', children: row.count }),
                jsx('span', { className: 'hg-table__num', children: row.completed }),
                jsx('span', {
                  className: 'hg-table__num',
                  children: row.avg ? `${row.avg}/10` : '—',
                }),
                jsx('span', {
                  className: 'hg-table__name',
                  title: row.best || '',
                  children: row.best || '—',
                }),
              ],
            },
            row.name,
          ),
        ),
      ],
    })
  }

  function topPodium(games, limit) {
    return jsx('div', {
      className: 'hg-top',
      children: games.slice(0, limit).map((game) =>
        jsxs(
          'button',
          {
            type: 'button',
            className: 'hg-top__item',
            'data-focus-id': game.slug,
            onClick: () => onOpenGame?.(game),
            children: [
              jsx(Cover, {
                className: 'hg-top__cover',
                fallbackClassName: 'hg-top__cover',
                src: game.cover,
              }),
              jsx('span', { className: 'hg-top__title', title: game.title, children: game.title }),
              jsx('span', {
                className: 'hg-top__meta',
                children: t('library.card_rating', { value: game.rating }),
              }),
            ],
          },
          game.slug,
        ),
      ),
    })
  }

  function skeleton() {
    return jsx('div', {
      className: 'hg-scroll',
      children: jsxs('div', {
        className: 'hg-content hg-stack',
        children: [
          jsx('div', {
            className: 'hg-tiles',
            children: Array.from({ length: 6 }, (_, index) =>
              jsx(Skeleton, { className: 'hg-tile', style: { height: '64px' } }, index),
            ),
          }),
          jsx('div', {
            className: 'hg-charts',
            children: Array.from({ length: 4 }, (_, index) =>
              jsx(Skeleton, { style: { height: '160px' } }, index),
            ),
          }),
        ],
      }),
    })
  }
}
