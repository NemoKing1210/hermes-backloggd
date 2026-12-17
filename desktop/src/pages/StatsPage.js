import { Codicon, EmptyState, Skeleton, useI18n, usePluginI18n, useQuery } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { Cover } from '../components/Cover.js'
import { getApi } from '../api.js'
import { ErrorView } from '../components/ErrorView.js'
import { StatsSkeleton } from '../components/skeletons.js'
import { BarChart } from '../components/charts/BarChart.js'
import { ColumnChart } from '../components/charts/ColumnChart.js'
import { Histogram } from '../components/charts/Histogram.js'
import { StatTile } from '../components/charts/StatTile.js'
import { ID } from '../const.js'
import { sharePercent, sparklinePoints } from '../lib/charts.js'
import { errorText } from '../lib/onboarding.js'
import { statLimits, visibleStatCards } from '../lib/stats.js'
import { shortDate } from '../lib/time.js'
import { makeT } from '../lib/ui.js'

const STATUS_COLORS = {
  completed: 'var(--hg-status-completed)',
  playing: 'var(--hg-status-playing)',
  dropped: 'var(--hg-status-dropped)',
  played_only: 'var(--hg-status-played-only)',
  backlog: 'var(--hg-status-backlog)',
  wishlist: 'var(--hg-status-wishlist)',
}

const BANDS = [
  { key: 'high', labelKey: 'stats.high', color: 'var(--hg-good)' },
  { key: 'mid', labelKey: 'stats.mid', color: 'var(--hg-warn)' },
  { key: 'low', labelKey: 'stats.low', color: 'var(--ui-red)' },
]

const BUDGET_ROWS = [
  { key: 'backlog', labelKey: 'stats.budget_backlog', color: STATUS_COLORS.backlog },
  { key: 'wishlist', labelKey: 'stats.budget_wishlist', color: STATUS_COLORS.wishlist },
  { key: 'completed', labelKey: 'stats.budget_completed', color: STATUS_COLORS.completed },
]

export function StatsPage({ config, onOpenGame }) {
  const t = makeT(usePluginI18n(ID))
  const { locale } = useI18n()
  const api = getApi()
  const stats = useQuery({
    queryKey: [ID, 'stats'],
    queryFn: () => api.stats(),
    staleTime: 30_000,
  })
  const historyQuery = useQuery({
    queryKey: [ID, 'history'],
    queryFn: () => api.history(),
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

  if (stats.isPending) return jsx(StatsSkeleton, { t })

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
  const partition = data.status_partition ?? []
  const showTiles = visible.has('tiles')
  const showMix = visible.has('partition')

  const charts = []
  if (visible.has('bands')) {
    charts.push(
      card(
        'stats.bands',
        jsx(ColumnChart, {
          label: t('stats.bands'),
          showValues: true,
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
    const genres = (data.genres ?? []).slice(0, limits.genres)
    charts.push(
      card(
        'stats.genres',
        jsxs('div', {
          className: 'hg-stack hg-stack--sm',
          children: [
            genres.length
              ? jsx(BarChart, {
                  columns: 2,
                  showShare: true,
                  items: genres.map((item) => ({
                    key: item.name,
                    label: item.name,
                    value: item.count,
                  })),
                })
              : jsx('p', { className: 'hg-note', children: '—' }),
            jsx('p', {
              className: 'hg-stat-card__foot',
              children: t('stats.coverage', {
                count: data.coverage?.meta ?? 0,
                total: data.coverage?.total ?? totals.total,
              }),
            }),
          ],
        }),
        { wide: true },
      ),
    )
  }
  if (visible.has('lengths')) {
    const lengths = data.lengths ?? []
    charts.push(
      card(
        'stats.lengths',
        lengths.length
          ? jsx(ColumnChart, {
              label: t('stats.lengths'),
              showValues: true,
              items: lengths.map((item) => ({
                key: item.id,
                label: t(`stats.${item.id}`),
                value: item.count,
              })),
            })
          : jsx('p', { className: 'hg-note', children: '—' }),
      ),
    )
  }
  if (visible.has('years')) {
    const years = (data.years ?? []).slice(0, limits.years)
    charts.push(
      card(
        'stats.years',
        years.length
          ? jsx(ColumnChart, {
              label: t('stats.years'),
              items: years.map((item) => ({
                key: String(item.year),
                label: String(item.year),
                value: item.count,
              })),
            })
          : jsx('p', { className: 'hg-note', children: '—' }),
      ),
    )
  }

  const split = []
  if (visible.has('budget') && data.budget) {
    split.push(card('stats.budget', budgetView(data.budget)))
  }
  if (visible.has('history')) {
    split.push(card('stats.history', historyView()))
  }

  const recentGames = data.recent ?? []
  const droppedGames = data.dropped ?? []
  const tail = []
  if (recentGames.length || visible.has('recent')) {
    tail.push(
      card(
        'stats.recent',
        recentGames.length
          ? jsx('div', {
              className: 'hg-pills hg-stats__pills',
              children: recentGames.map((game) =>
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
            })
          : jsx('p', { className: 'hg-note', children: '—' }),
      ),
    )
  }
  if (visible.has('dropped') && droppedGames.length) {
    tail.push(
      card(
        'stats.dropped_title',
        jsx('div', {
          className: 'hg-pills hg-stats__pills',
          children: droppedGames.map((game) =>
            jsx(
              'button',
              {
                type: 'button',
                className: 'hg-pill',
                onClick: () => onOpenGame?.({ slug: game.slug, title: game.title, id: game.slug }),
                children: game.title,
              },
              game.slug,
            ),
          ),
        }),
      ),
    )
  }

  return jsx('div', {
    className: 'hg-scroll',
    children: jsxs('div', {
      className: 'hg-content hg-stats-page',
      children: [
        showTiles || showMix
          ? jsxs('section', {
              className: 'hg-stats__overview',
              children: [
                showTiles
                  ? jsxs('div', {
                      className: 'hg-stats__strip',
                      children: [
                        jsx(
                          StatTile,
                          { lead: true, label: t('stats.total'), value: totals.total },
                          'total',
                        ),
                        jsx(
                          StatTile,
                          {
                            label: t('stats.rated'),
                            value: totals.rated,
                            hint: totals.unrated
                              ? t('stats.unrated_count', { count: totals.unrated })
                              : null,
                          },
                          'rated',
                        ),
                        jsx(
                          StatTile,
                          {
                            label: t('stats.average'),
                            value: t('stats.avg_rating', { value: totals.average_rating ?? 0 }),
                          },
                          'average',
                        ),
                        jsx(
                          StatTile,
                          { label: t('stats.favorites'), value: totals.favorites },
                          'favorites',
                        ),
                        jsx(
                          StatTile,
                          { label: t('stats.completed'), value: totals.completed },
                          'completed',
                        ),
                        jsx(StatTile, { label: t('stats.dropped'), value: dropped }, 'dropped'),
                      ],
                    })
                  : null,
                showTiles && showMix ? jsx('div', { className: 'hg-stats__rule' }) : null,
                showMix ? statusMix(partition, totals.total) : null,
              ],
            })
          : null,
        charts.length ? jsx('div', { className: 'hg-stats__grid', children: charts }) : null,
        split.length ? jsx('div', { className: 'hg-stats__split', children: split }) : null,
        visible.has('series')
          ? card('stats.series', seriesTable(data.series ?? [], limits.series), { wide: true })
          : null,
        visible.has('top')
          ? card('stats.top', topPodium(data.top_games ?? [], limits.top), { wide: true })
          : null,
        tail.length ? jsx('div', { className: 'hg-stats__split', children: tail }) : null,
      ],
    }),
  })

  function statusMix(items, total) {
    const segments = items.filter((item) => Number(item.count) > 0)
    const legend = items.map((item) => {
      const count = Number(item.count) || 0
      return {
        id: item.id,
        count,
        pct: sharePercent(count, total),
      }
    })
    const summary = legend
      .map((item) => `${t(`sections.${item.id}`)}: ${item.count} (${item.pct}%)`)
      .join(', ')
    return jsxs('div', {
      className: 'hg-mix',
      children: [
        jsxs('div', {
          className: 'hg-mix__head',
          children: [
            jsx('h3', { className: 'hg-stat-card__title', children: t('stats.partition') }),
            jsx('span', {
              className: 'hg-mix__total hg-num',
              children: `${total} ${t('stats.partition_total')}`,
            }),
          ],
        }),
        jsx('div', {
          className: 'hg-mix__bar',
          role: 'img',
          'aria-label': `${t('stats.partition')}: ${summary}`,
          children: segments.map((item) =>
            jsx(
              'span',
              {
                className: 'hg-mix__seg',
                title: `${t(`sections.${item.id}`)}: ${item.count} (${sharePercent(item.count, total)}%)`,
                style: {
                  flexGrow: Number(item.count),
                  background: STATUS_COLORS[item.id] ?? 'var(--ui-accent)',
                },
              },
              item.id,
            ),
          ),
        }),
        jsx('div', {
          className: 'hg-mix__legend',
          children: legend.map((item) =>
            jsxs(
              'div',
              {
                className: `hg-mix__item${item.count ? '' : ' hg-mix__item--zero'}`,
                children: [
                  jsx('span', {
                    className: 'hg-mix__swatch',
                    style: { background: STATUS_COLORS[item.id] ?? 'var(--ui-accent)' },
                  }),
                  jsx('span', {
                    className: 'hg-mix__name',
                    title: t(`sections.${item.id}`),
                    children: t(`sections.${item.id}`),
                  }),
                  jsx('span', { className: 'hg-mix__count hg-num', children: item.count }),
                  jsx('span', { className: 'hg-mix__pct hg-num', children: `${item.pct}%` }),
                ],
              },
              item.id,
            ),
          ),
        }),
      ],
    })
  }

  function budgetView(budget) {
    const items = BUDGET_ROWS.map((row) => {
      const bucket = budget?.[row.key] ?? {}
      return {
        ...row,
        hours: Number(bucket.hours) || 0,
        games: Number(bucket.games) || 0,
      }
    })
    const totalHours = items.reduce((sum, item) => sum + item.hours, 0)
    const barLabel = items
      .map((item) => `${t(item.labelKey)}: ${t('stats.budget_hours', { hours: item.hours })}`)
      .join(', ')
    return jsxs('div', {
      className: 'hg-budget',
      children: [
        totalHours > 0
          ? jsx('div', {
              className: 'hg-mix__bar hg-budget__bar',
              role: 'img',
              'aria-label': `${t('stats.budget')}: ${barLabel}`,
              children: items
                .filter((item) => item.hours > 0)
                .map((item) =>
                  jsx(
                    'span',
                    {
                      className: 'hg-mix__seg',
                      title: `${t(item.labelKey)}: ${t('stats.budget_hours', { hours: item.hours })}`,
                      style: { flexGrow: item.hours, background: item.color },
                    },
                    item.key,
                  ),
                ),
            })
          : null,
        jsx('div', {
          className: 'hg-budget__cells',
          children: items.map((item) =>
            jsxs(
              'div',
              {
                className: 'hg-budget__cell',
                children: [
                  jsxs('span', {
                    className: 'hg-budget__label',
                    children: [
                      jsx('span', {
                        className: 'hg-mix__swatch',
                        style: { background: item.color },
                      }),
                      t(item.labelKey),
                    ],
                  }),
                  jsx('span', {
                    className: 'hg-budget__value',
                    children: t('stats.budget_hours', { hours: item.hours }),
                  }),
                  jsx('span', {
                    className: 'hg-budget__hint',
                    children: t('stats.budget_games', { count: item.games }),
                  }),
                ],
              },
              item.key,
            ),
          ),
        }),
        jsx('p', {
          className: 'hg-stat-card__foot',
          children: t('stats.budget_coverage', {
            covered: budget?.coverage?.with_hltb ?? 0,
            total: budget?.coverage?.total ?? 0,
          }),
        }),
      ],
    })
  }

  function historyView() {
    if (historyQuery.error) {
      return jsx('p', {
        role: 'alert',
        className: 'hg-error',
        children: errorText(t, historyQuery.error),
      })
    }
    if (historyQuery.isPending) return jsx(Skeleton, { style: { height: '96px' } })
    const history = historyQuery.data ?? {}
    const snapshots = history.snapshots ?? []
    if (!snapshots.length) {
      return jsx('p', { className: 'hg-note', children: t('stats.history_empty') })
    }
    const diff = history.latest_diff
    const insights = history.insights ?? []
    const spark = sparklinePoints(
      snapshots.map((item) => Number(item.total ?? item.totals?.total ?? 0) || 0),
    )
    const rows = diff
      ? [
          diffRow('stats.history_added', diff.added, 'added'),
          diffRow('stats.history_completed', diff.completed, 'done'),
          diffRow('stats.history_dropped', diff.dropped, 'dropped'),
          ratingRow(diff.rating_changed),
        ].filter(Boolean)
      : []
    return jsxs('div', {
      className: 'hg-history',
      children: [
        insights.length
          ? jsx('div', {
              className: 'hg-history__insights',
              children: insights.map((item, index) =>
                jsxs(
                  'span',
                  {
                    className: 'hg-insight',
                    children: [
                      jsx('span', {
                        className: 'hg-insight__icon',
                        children: jsx(Codicon, { name: insightIcon(item.code) }),
                      }),
                      jsx('span', {
                        children: t(`stats.insight_${item.code}`, item.params),
                      }),
                    ],
                  },
                  `${item.code}-${index}`,
                ),
              ),
            })
          : null,
        rows.length ? jsx('div', { className: 'hg-history__diff', children: rows }) : null,
        jsxs('div', {
          className: 'hg-history__snaps',
          children: [
            spark
              ? jsxs('div', {
                  className: 'hg-spark',
                  children: jsxs('svg', {
                    viewBox: '0 0 120 32',
                    role: 'img',
                    'aria-label': t('stats.history_snapshots'),
                    children: [
                      jsx('polygon', { className: 'hg-spark__area', points: spark.area }),
                      jsx('polyline', { className: 'hg-spark__line', points: spark.line }),
                      jsx('circle', {
                        className: 'hg-spark__dot',
                        cx: spark.last[0],
                        cy: spark.last[1],
                        r: 2.5,
                      }),
                    ],
                  }),
                })
              : null,
            jsxs('div', {
              className: 'hg-history__snap-list',
              children: [
                jsx('span', {
                  className: 'hg-label',
                  children: t('stats.history_snapshots'),
                }),
                ...snapshots
                  .slice(-5)
                  .reverse()
                  .map((item) =>
                    jsxs(
                      'div',
                      {
                        className: 'hg-history__snap',
                        children: [
                          jsx('span', {
                            className: 'hg-history__snap-date',
                            children: shortDate(item.synced_at, locale),
                          }),
                          jsx('span', {
                            className: 'hg-history__snap-total hg-num',
                            children: item.total ?? 0,
                          }),
                        ],
                      },
                      item.synced_at,
                    ),
                  ),
              ],
            }),
          ],
        }),
      ],
    })
  }

  function diffRow(labelKey, items, tone) {
    if (!items?.length) return null
    const names = items
      .slice(0, 4)
      .map((item) => item.title)
      .join(', ')
    const more = items.length > 4 ? ` +${items.length - 4}` : ''
    return jsxs('div', {
      className: `hg-diff hg-diff--${tone}`,
      children: [
        jsx('span', { className: 'hg-diff__label', children: t(labelKey) }),
        jsx('span', {
          className: 'hg-diff__names',
          title: items.map((item) => item.title).join(', '),
          children: `${names}${more}`,
        }),
        jsx('span', { className: 'hg-diff__count hg-num', children: items.length }),
      ],
    })
  }

  function ratingRow(items) {
    if (!items?.length) return null
    const text = items
      .slice(0, 4)
      .map((item) => `${item.title} ${item.from ?? '—'} → ${item.to ?? '—'}`)
      .join(', ')
    const more = items.length > 4 ? ` +${items.length - 4}` : ''
    return jsxs('div', {
      className: 'hg-diff hg-diff--rating',
      children: [
        jsx('span', { className: 'hg-diff__label', children: t('stats.history_rating') }),
        jsx('span', {
          className: 'hg-diff__names',
          title: items.map((item) => item.title).join(', '),
          children: `${text}${more}`,
        }),
        jsx('span', { className: 'hg-diff__count hg-num', children: items.length }),
      ],
    })
  }

  function card(labelKey, children, options = {}) {
    return jsxs(
      'section',
      {
        className: `hg-stat-card${options.wide ? ' hg-stat-card--wide' : ''}`,
        children: [
          jsx('header', {
            className: 'hg-stat-card__head',
            children: jsx('h3', { className: 'hg-stat-card__title', children: t(labelKey) }),
          }),
          children,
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
            jsx('span', { className: 'hg-table__best', children: t('stats.series_best') }),
          ],
        }),
        ...rows.slice(0, limit).map((row) => {
          const share = sharePercent(row.completed, row.count)
          return jsxs(
            'div',
            {
              className: 'hg-table__row',
              children: [
                jsx('span', { className: 'hg-table__name', title: row.name, children: row.name }),
                jsx('span', { className: 'hg-table__num', children: row.count }),
                jsxs('span', {
                  className: 'hg-table__done',
                  title: `${row.completed}/${row.count}`,
                  children: [
                    jsx('span', {
                      className: 'hg-meter',
                      children: jsx('span', {
                        className: 'hg-meter__fill',
                        style: { width: `${share}%` },
                      }),
                    }),
                    jsx('span', { className: 'hg-table__num', children: row.completed }),
                  ],
                }),
                jsx('span', {
                  className: 'hg-table__num',
                  children: row.avg ? `${row.avg}/10` : '—',
                }),
                jsx('span', {
                  className: 'hg-table__best',
                  title: row.best || '',
                  children: row.best || '—',
                }),
              ],
            },
            row.name,
          )
        }),
      ],
    })
  }

  function topPodium(games, limit) {
    return jsx('div', {
      className: 'hg-top',
      children: games.slice(0, limit).map((game, index) =>
        jsxs(
          'button',
          {
            type: 'button',
            className: 'hg-top__item',
            'data-focus-id': game.slug,
            onClick: () => onOpenGame?.(game),
            children: [
              jsxs('span', {
                className: 'hg-top__cover-wrap',
                children: [
                  jsx(Cover, {
                    className: 'hg-top__cover',
                    fallbackClassName: 'hg-top__cover',
                    alt: game.title,
                    src: game.cover,
                  }),
                  jsx('span', {
                    className: 'hg-top__rank hg-num',
                    children: index + 1,
                  }),
                ],
              }),
              jsxs('span', {
                className: 'hg-top__body',
                children: [
                  jsx('span', {
                    className: 'hg-top__title',
                    title: game.title,
                    children: game.title,
                  }),
                  jsxs('span', {
                    className: 'hg-top__meta',
                    children: [
                      jsx(Codicon, { name: 'star-full', className: 'hg-top__star' }),
                      t('library.card_rating', { value: game.rating }),
                    ],
                  }),
                ],
              }),
            ],
          },
          game.slug,
        ),
      ),
    })
  }
}

function insightIcon(code) {
  if (code === 'completed_more') return 'check'
  if (code === 'rating_up' || code === 'backlog_grew') return 'arrow-up'
  if (code === 'rating_down' || code === 'backlog_shrank') return 'arrow-down'
  return 'info'
}
