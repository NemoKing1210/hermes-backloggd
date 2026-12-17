import { Skeleton } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'

const RAIL_ROWS = [72, 58, 84, 64, 76, 52, 68, 60]

function loadingLabel(t) {
  return t ? t('app.loading') : 'Loading…'
}

function statusProps(t, className) {
  return {
    'aria-busy': true,
    'aria-label': loadingLabel(t),
    className,
    role: 'status',
  }
}

function cardSkeleton(index, ratio = 'poster') {
  return jsxs(
    'div',
    {
      className: 'hg-card hg-skel-card',
      children: [
        jsx(Skeleton, {
          className: `hg-skeleton hg-skel-poster hg-skel-poster--${ratio}`,
        }),
        jsx(Skeleton, {
          className: 'hg-skel hg-skel-line hg-skel-line--title',
          style: { width: `${52 + (index % 4) * 11}%` },
        }),
        jsxs('div', {
          className: 'hg-skel-badge-row',
          children: [
            jsx(Skeleton, { className: 'hg-skel hg-skel-line hg-skel-line--meta' }),
            jsx(Skeleton, { className: 'hg-skel hg-skel-badge' }),
          ],
        }),
      ],
    },
    `card-${index}`,
  )
}

export function PageSkeleton({ dir, t }) {
  return jsxs('div', {
    ...statusProps(t, 'hg-page hg-skeleton-page'),
    dir,
    children: [
      jsxs('div', {
        className: 'hg-page-header hg-skeleton-header',
        children: [
          jsx(Skeleton, { className: 'hg-skel hg-skel-icon' }),
          jsx(Skeleton, { className: 'hg-skel hg-skel-title' }),
          jsx(Skeleton, { className: 'hg-skel hg-skel-badge' }),
          jsxs('div', {
            className: 'hg-skeleton-tabs',
            children: [
              jsx(Skeleton, { className: 'hg-skel hg-skel-tab' }, 'tab-1'),
              jsx(Skeleton, { className: 'hg-skel hg-skel-tab' }, 'tab-2'),
            ],
          }),
          jsx('div', { className: 'hg-grow' }),
          jsx(Skeleton, { className: 'hg-skel hg-skel-action hg-skel-action--icon' }, 'action-1'),
          jsx(Skeleton, { className: 'hg-skel hg-skel-action hg-skel-action--icon' }, 'action-2'),
          jsx(Skeleton, { className: 'hg-skel hg-skel-action hg-skel-action--icon' }, 'action-3'),
        ],
      }),
      jsxs('div', {
        className: 'hg-skeleton-banner',
        children: [
          jsx(Skeleton, { className: 'hg-skel hg-skel-note', style: { width: 180 } }),
          jsx('div', { className: 'hg-grow' }),
          jsx(Skeleton, { className: 'hg-skel hg-skel-note', style: { width: 64 } }),
        ],
      }),
      jsxs('div', {
        className: 'hg-skeleton-library',
        children: [
          jsxs('div', {
            className: 'hg-skeleton-rail',
            children: [
              jsxs('div', {
                className: 'hg-skel-rail-group',
                children: RAIL_ROWS.map((width, index) =>
                  jsxs(
                    'div',
                    {
                      className: 'hg-skel-rail-row',
                      children: [
                        jsx(Skeleton, { className: 'hg-skel hg-skel-note', style: { width } }),
                        jsx(Skeleton, { className: 'hg-skel hg-skel-count' }),
                      ],
                    },
                    `rail-${index}`,
                  ),
                ),
              }),
              jsxs('div', {
                className: 'hg-skel-rail-group',
                children: [
                  jsx(Skeleton, { className: 'hg-skel hg-skel-note', style: { width: 54 } }),
                  jsx('div', {
                    className: 'hg-skel-pills',
                    children: [0, 1, 2, 3, 4, 5, 6, 7].map((index) =>
                      jsx(Skeleton, { className: 'hg-skel hg-skel-pill' }, `pill-${index}`),
                    ),
                  }),
                ],
              }),
            ],
          }),
          jsxs('div', {
            className: 'hg-skeleton-main',
            children: [
              jsxs('div', {
                className: 'hg-skeleton-toolbar',
                children: [
                  jsx(Skeleton, { className: 'hg-skel hg-skel-search' }),
                  jsx(Skeleton, { className: 'hg-skel hg-skel-note', style: { width: 74 } }),
                  jsx('div', { className: 'hg-grow' }),
                  jsx(Skeleton, { className: 'hg-skel hg-skel-chip' }),
                  jsx(Skeleton, { className: 'hg-skel hg-skel-chip' }),
                  jsx(Skeleton, { className: 'hg-skel hg-skel-action' }),
                ],
              }),
              jsx('div', {
                className: 'hg-skeleton-scroll',
                children: jsx('div', {
                  className: 'hg-grid hg-skeleton-grid',
                  children: [0, 1, 2, 3, 4, 5, 6, 7].map((index) => cardSkeleton(index)),
                }),
              }),
            ],
          }),
        ],
      }),
    ],
  })
}

export function LibrarySkeleton({ t, count = 12, view = 'grid', style, ratio = 'poster' }) {
  const items = Array.from({ length: view === 'list' ? 8 : count }, (_, index) => index)
  if (view === 'list') {
    return jsx('div', {
      ...statusProps(t, 'hg-list hg-skeleton-library-list'),
      style,
      children: items.map((index) =>
        jsxs(
          'div',
          {
            className: 'hg-list-row hg-skel-list-row',
            children: [
              jsx(Skeleton, { className: 'hg-skel hg-skel-row-cover' }),
              jsxs('div', {
                className: 'hg-list-row__main hg-skel-list-main',
                children: [
                  jsx(Skeleton, {
                    className: 'hg-skel hg-skel-line hg-skel-line--title',
                    style: { width: `${48 + (index % 4) * 9}%` },
                  }),
                  jsx(Skeleton, {
                    className: 'hg-skel hg-skel-line hg-skel-line--meta',
                    style: { width: `${30 + (index % 3) * 8}%` },
                  }),
                ],
              }),
              jsx(Skeleton, { className: 'hg-skel hg-skel-badge' }),
            ],
          },
          `row-${index}`,
        ),
      ),
    })
  }
  return jsx('div', {
    ...statusProps(t, 'hg-grid hg-skeleton-library-grid'),
    style,
    children: items.map((index) => cardSkeleton(index, ratio)),
  })
}

export function StatsSkeleton({ t }) {
  return jsx('div', {
    ...statusProps(t, 'hg-scroll hg-skeleton-stats'),
    children: jsxs('div', {
      className: 'hg-content hg-skeleton-stats-body hg-stats-page',
      children: [
        jsxs('div', {
          className: 'hg-stats__overview',
          children: [
            jsx('div', {
              className: 'hg-stats__strip',
              children: [0, 1, 2, 3, 4, 5].map((index) =>
                jsxs(
                  'div',
                  {
                    className: 'hg-tile hg-skel-tile',
                    children: [
                      jsx(Skeleton, { className: 'hg-skel hg-skel-line hg-skel-line--meta' }),
                      jsx(Skeleton, {
                        className: 'hg-skel hg-skel-line hg-skel-line--value',
                        style: { width: `${48 + (index % 3) * 12}%` },
                      }),
                      jsx(Skeleton, {
                        className: 'hg-skel hg-skel-note',
                        style: { width: `${58 + (index % 2) * 14}%` },
                      }),
                    ],
                  },
                  `tile-${index}`,
                ),
              ),
            }),
            jsx('div', { className: 'hg-stats__rule' }),
            jsxs('div', {
              className: 'hg-mix',
              children: [
                jsxs('div', {
                  className: 'hg-mix__head',
                  children: [
                    jsx(Skeleton, {
                      className: 'hg-skel hg-skel-heading',
                      style: { width: 96 },
                    }),
                    jsx(Skeleton, { className: 'hg-skel hg-skel-note', style: { width: 56 } }),
                  ],
                }),
                jsx(Skeleton, { className: 'hg-skel hg-skel-bar' }),
                jsx('div', {
                  className: 'hg-mix__legend',
                  children: [0, 1, 2, 3, 4, 5].map((index) =>
                    jsx(
                      Skeleton,
                      {
                        className: 'hg-skel hg-skel-line hg-skel-line--meta',
                        style: { width: `${64 + (index % 3) * 10}%` },
                      },
                      `legend-${index}`,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
        jsx('div', {
          className: 'hg-stats__grid',
          children: [0, 1, 2, 3].map((index) =>
            jsxs(
              'div',
              {
                className: 'hg-stat-card hg-skel-chart-card',
                children: [
                  jsx('div', {
                    className: 'hg-stat-card__head',
                    children: jsx(Skeleton, {
                      className: 'hg-skel hg-skel-heading',
                      style: { width: 108 + (index % 2) * 24 },
                    }),
                  }),
                  jsx(Skeleton, { className: 'hg-skel hg-skel-chart' }),
                ],
              },
              `chart-${index}`,
            ),
          ),
        }),
        jsxs('div', {
          className: 'hg-stat-card hg-skel-history',
          children: [
            jsx('div', {
              className: 'hg-stat-card__head',
              children: jsx(Skeleton, {
                className: 'hg-skel hg-skel-heading',
                style: { width: 92 },
              }),
            }),
            jsx(Skeleton, { className: 'hg-skel hg-skel-history-line' }),
            jsx(Skeleton, {
              className: 'hg-skel hg-skel-history-line hg-skel-history-line--short',
            }),
          ],
        }),
      ],
    }),
  })
}

export function SettingsSkeleton({ t }) {
  return jsxs('div', {
    ...statusProps(t, 'hg-settings-section hg-skeleton-settings'),
    children: [
      jsxs('div', {
        className: 'hg-skel-section-head',
        children: [
          jsx(Skeleton, { className: 'hg-skel hg-skel-heading', style: { width: 148 } }),
          jsx(Skeleton, { className: 'hg-skel hg-skel-note', style: { width: 236 } }),
        ],
      }),
      [0, 1, 2, 3].map((index) =>
        jsxs(
          'div',
          {
            className: 'hg-skel-setting-row',
            children: [
              jsxs('div', {
                className: 'hg-skel-setting-text',
                children: [
                  jsx(Skeleton, {
                    className: 'hg-skel hg-skel-setting-label',
                    style: { width: 112 + index * 20 },
                  }),
                  jsx(Skeleton, {
                    className: 'hg-skel hg-skel-setting-hint',
                    style: { width: 196 + index * 26 },
                  }),
                ],
              }),
              jsx(Skeleton, {
                className: `hg-skel hg-skel-setting-control${
                  index === 1 ? ' hg-skel-setting-control--toggle' : ''
                }`,
              }),
            ],
          },
          `setting-${index}`,
        ),
      ),
      jsxs('div', {
        className: 'hg-skel-setting-note',
        children: [
          jsx(Skeleton, { className: 'hg-skel hg-skel-note', style: { width: '42%' } }),
          jsx(Skeleton, { className: 'hg-skel hg-skel-note', style: { width: '68%' } }),
        ],
      }),
    ],
  })
}

export function PlayDialogSkeleton({ t }) {
  return jsxs('div', {
    ...statusProps(t, 'hg-dialog__list hg-skeleton-play'),
    children: [0, 1, 2].map((index) =>
      jsxs(
        'div',
        {
          className: 'hg-skel-choice',
          children: [
            jsx(Skeleton, { className: 'hg-skel hg-skel-choice-cover' }),
            jsxs('div', {
              className: 'hg-grow hg-skel-choice-body',
              children: [
                jsx(Skeleton, {
                  className: 'hg-skel hg-skel-choice-title',
                  style: { width: `${54 + index * 9}%` },
                }),
                jsx(Skeleton, {
                  className: 'hg-skel hg-skel-choice-meta',
                  style: { width: `${68 - index * 8}%` },
                }),
              ],
            }),
            jsx(Skeleton, { className: 'hg-skel hg-skel-badge' }),
          ],
        },
        `choice-${index}`,
      ),
    ),
  })
}

export function ImportPreviewSkeleton({ t }) {
  return jsxs('div', {
    ...statusProps(t, 'hg-stack hg-stack--xs hg-skeleton-import'),
    children: [0, 1, 2].map((index) =>
      jsxs(
        'div',
        {
          className: 'hg-skel-import-row',
          children: [
            jsx(Skeleton, { className: 'hg-skel hg-skel-import-check' }),
            jsxs('div', {
              className: 'hg-skel-import-body',
              children: [
                jsx(Skeleton, {
                  className: 'hg-skel hg-skel-import-name',
                  style: { width: `${50 + index * 10}%` },
                }),
                jsx(Skeleton, {
                  className: 'hg-skel hg-skel-import-meta',
                  style: { width: `${72 - index * 6}%` },
                }),
              ],
            }),
            jsx(Skeleton, { className: 'hg-skel hg-skel-badge' }),
            jsx(Skeleton, { className: 'hg-skel hg-skel-import-action' }),
          ],
        },
        `import-${index}`,
      ),
    ),
  })
}
