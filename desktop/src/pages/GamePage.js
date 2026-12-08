import {
  Badge,
  Button,
  Codicon,
  ScrollArea,
  host,
  usePluginI18n,
  useQuery,
} from '@hermes/plugin-sdk'
import { useCallback, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { getApi } from '../api.js'
import { ErrorView } from '../components/ErrorView.js'
import { ScreenshotViewer } from '../components/ScreenshotViewer.js'
import { HltbBlock } from '../components/blocks/HltbBlock.js'
import { MetaBlock } from '../components/blocks/MetaBlock.js'
import { SeriesBlock } from '../components/blocks/SeriesBlock.js'
import { SimilarBlock } from '../components/blocks/SimilarBlock.js'
import { SteamBlock } from '../components/blocks/SteamBlock.js'
import { ID } from '../const.js'
import { queryBlocks, visibleBlocks } from '../lib/blocks.js'
import { makeT } from '../lib/ui.js'

export function GamePage({ config, ctx, game, locale, onBack, onOpenGame }) {
  const t = makeT(usePluginI18n(ID))
  const api = getApi()
  const blocks = visibleBlocks(config)
  const queries = queryBlocks(blocks)
  const [shotIndex, setShotIndex] = useState(null)

  const detail = useQuery({
    queryKey: [ID, 'game', game.id],
    queryFn: () => api.game(game.id),
    staleTime: 60_000,
  })
  const row = detail.data?.game ?? game
  const series = detail.data?.series ?? []

  const meta = useQuery({
    queryKey: [ID, 'game-meta', row.slug],
    queryFn: () => api.meta([row.slug]),
    enabled: queries.meta,
    staleTime: 10 * 60_000,
  })
  const hltb = useQuery({
    queryKey: [ID, 'game-hltb', row.title],
    queryFn: () => api.hltb([row.title]),
    enabled: queries.hltb,
    staleTime: 10 * 60_000,
  })
  const steam = useQuery({
    queryKey: [ID, 'game-steam', row.title],
    queryFn: () => api.steamGame(row.title),
    enabled: queries.steam,
    staleTime: 10 * 60_000,
  })
  const similar = useQuery({
    queryKey: [ID, 'game-similar', row.id],
    queryFn: () => api.similar(row.id),
    enabled: queries.similar,
    staleTime: 60_000,
  })

  const refine = useCallback(async () => {
    const titles = (similar.data?.items ?? []).map((item) => item.title)
    if (!titles.length) return
    try {
      await api.steamPrefetch(titles, 8)
    } finally {
      similar.refetch?.()
    }
  }, [api, similar])

  const copyTitle = async () => {
    const ok = await ctx?.os?.writeClipboard?.(row.title)
    host.notify({ kind: ok ? 'info' : 'error', message: ok ? t('game.copied') : row.title })
  }

  if (detail.error) {
    return jsx(ErrorView, {
      error: detail.error,
      onRetry: () => detail.refetch?.(),
      t,
      titleKey: 'game.not_found',
    })
  }

  return jsxs('div', {
    style: { display: 'grid', gridTemplateRows: 'auto 1fr', minHeight: 0 },
    children: [
      jsxs('header', {
        style: { display: 'grid', gap: '12px', padding: '0 20px 10px' },
        children: [
          jsx(Button, {
            variant: 'ghost',
            size: 'xs',
            onClick: onBack,
            children: [jsx(Codicon, { name: 'arrow-left' }), t('game.back')],
          }),
          jsxs('div', {
            style: { display: 'flex', gap: '14px', alignItems: 'flex-start', flexWrap: 'wrap' },
            children: [
              row.cover
                ? jsx('img', {
                    src: row.cover,
                    alt: '',
                    style: {
                      width: '96px',
                      height: '128px',
                      objectFit: 'cover',
                      borderRadius: '6px',
                      border: '1px solid var(--ui-stroke-secondary)',
                    },
                  })
                : null,
              jsxs('div', {
                style: { display: 'grid', gap: '6px', minWidth: 0, flex: 1 },
                children: [
                  jsx('h2', {
                    style: { margin: 0, fontSize: '18px', fontWeight: 600 },
                    children: row.title,
                  }),
                  jsxs('div', {
                    style: { display: 'flex', gap: '4px', flexWrap: 'wrap' },
                    children: [
                      row.rating !== null && row.rating !== undefined
                        ? jsx(Badge, {
                            variant: 'secondary',
                            children: t('library.card_rating', { value: row.rating }),
                          })
                        : null,
                      ...(row.statuses ?? []).map((status) =>
                        jsx(Badge, { variant: 'outline', children: t(`status.${status}`) }, status),
                      ),
                      row.favorite
                        ? jsx(Badge, { variant: 'secondary', children: t('library.favorite') })
                        : null,
                    ],
                  }),
                  jsxs('div', {
                    style: { display: 'flex', gap: '6px', flexWrap: 'wrap' },
                    children: [
                      jsx(Button, {
                        variant: 'secondary',
                        size: 'xs',
                        onClick: () => host.openExternal(row.url),
                        children: [jsx(Codicon, { name: 'link-external' }), t('game.open')],
                      }),
                      jsx(Button, {
                        variant: 'ghost',
                        size: 'xs',
                        onClick: copyTitle,
                        children: [jsx(Codicon, { name: 'copy' }), t('game.copy')],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      jsx(ScrollArea, {
        style: { minHeight: 0, padding: '0 20px 24px' },
        children: jsxs('div', {
          style: { display: 'grid', gap: '18px', maxWidth: '880px' },
          children: [
            section('blocks.backloggd', 'backloggd', () =>
              jsx(MetaBlock, {
                error: meta.error,
                loading: queries.meta && meta.isPending,
                meta: meta.data?.[row.slug],
                t,
              }),
            ),
            section('blocks.hltb', 'hltb', () =>
              jsx(HltbBlock, {
                data: hltb.data?.[row.title],
                error: hltb.error,
                loading: queries.hltb && hltb.isPending,
                t,
              }),
            ),
            section('blocks.steam', 'steam', () =>
              jsx(SteamBlock, {
                data: steam.data,
                error: steam.error,
                loading: queries.steam && steam.isPending,
                locale,
                onOpenShot: setShotIndex,
                onRefine: refine,
                showMetacritic: blocks.includes('metacritic'),
                showScreenshots: blocks.includes('screenshots'),
                t,
              }),
            ),
            section('blocks.similar', 'similar', () =>
              jsx(SimilarBlock, {
                error: similar.error,
                items: similar.data?.items,
                loading: queries.similar && similar.isPending,
                onOpen: onOpenGame,
                t,
              }),
            ),
            section('blocks.series', 'series', () =>
              jsx(SeriesBlock, { items: series, onOpen: onOpenGame, t }),
            ),
            shotIndex !== null && steam.data?.screenshots?.length
              ? jsx(ScreenshotViewer, {
                  ctx,
                  index: shotIndex,
                  onClose: () => setShotIndex(null),
                  onIndex: setShotIndex,
                  shots: steam.data.screenshots.map((shot) => ({ ...shot, alt: row.title })),
                  t,
                })
              : null,
          ],
        }),
      }),
    ],
  })

  function section(labelKey, id, render) {
    if (!blocks.includes(id)) return null
    return jsxs('section', {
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
        render(),
      ],
    })
  }
}
