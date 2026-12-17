import { Badge, Button, Codicon, Tip, host, usePluginI18n, useQuery } from '@hermes/plugin-sdk'
import { useCallback, useEffect, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { Cover } from '../components/Cover.js'
import { getApi } from '../api.js'
import { ErrorBoundary } from '../components/ErrorBoundary.js'
import { GameActions } from '../components/GameActions.js'
import { PersonalDialog } from '../components/PersonalDialog.js'
import { ErrorView } from '../components/ErrorView.js'
import { PageHeader } from '../components/PageHeader.js'
import { ScreenshotViewer } from '../components/ScreenshotViewer.js'
import { HltbBlock } from '../components/blocks/HltbBlock.js'
import { MetaBlock } from '../components/blocks/MetaBlock.js'
import { ScreenshotsBlock } from '../components/blocks/ScreenshotsBlock.js'
import { SeriesBlock } from '../components/blocks/SeriesBlock.js'
import { SimilarBlock } from '../components/blocks/SimilarBlock.js'
import { SteamBlock } from '../components/blocks/SteamBlock.js'
import { ID } from '../const.js'
import { blockDetails, queryBlocks, visibleBlocks } from '../lib/blocks.js'
import { gameSections, heroSummary } from '../lib/gameLayout.js'
import { makeT } from '../lib/ui.js'

export function GamePage({ config, ctx, game, locale, onBack, onOpenGame }) {
  const t = makeT(usePluginI18n(ID))
  const api = getApi()
  const blocks = visibleBlocks(config)
  const details = blockDetails(config)
  const queries = queryBlocks(blocks)
  const seriesLimit = Number(config?.series?.limit ?? 0)
  const [shotIndex, setShotIndex] = useState(null)
  const [steamRefresh, setSteamRefresh] = useState(0)
  const [personalOpen, setPersonalOpen] = useState(false)
  const gameKey = game.id ?? game.slug

  useEffect(() => {
    setSteamRefresh(0)
    setPersonalOpen(false)
  }, [gameKey])

  const detail = useQuery({
    queryKey: [ID, 'game', gameKey],
    queryFn: () => api.game(gameKey),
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
    queryKey: [ID, 'game-steam', row.title, steamRefresh],
    queryFn: () => api.steamGame(row.title, steamRefresh > 0 ? { refresh: true } : {}),
    enabled: queries.steam,
    staleTime: 10 * 60_000,
  })
  const similar = useQuery({
    queryKey: [ID, 'game-similar', row.id ?? gameKey],
    queryFn: () => api.similar(row.id ?? gameKey),
    enabled: queries.similar,
    staleTime: 60_000,
  })

  const hasScreenshots = steam.isPending ? true : Boolean(steam.data?.screenshots?.length)
  const sections = gameSections(blocks, { hasScreenshots })

  const refine = useCallback(async () => {
    const titles = (similar.data?.items ?? []).map((item) => item.title)
    try {
      if (titles.length) await api.steamPrefetch(titles, 8)
    } finally {
      setSteamRefresh((value) => value + 1)
      similar.refetch?.()
    }
  }, [api, similar])

  const copyTitle = async () => {
    const ok = await ctx?.os?.writeClipboard?.(row.title)
    host.notify({ kind: ok ? 'info' : 'error', message: ok ? t('game.copied') : row.title })
  }

  return jsxs('div', {
    className: 'hg-game-page',
    children: [
      header(),
      detail.error
        ? jsx('div', {
            className: 'hg-scroll hg-content',
            children: jsx(ErrorView, {
              error: detail.error,
              onRetry: () => detail.refetch?.(),
              t,
              titleKey: 'game.not_found',
            }),
          })
        : body(),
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
      blocks.includes('personal')
        ? jsx(PersonalDialog, {
            game: row,
            open: personalOpen,
            onClose: () => setPersonalOpen(false),
            t,
          })
        : null,
    ],
  })

  function header() {
    return jsx(PageHeader, {
      id: 'hermes-backloggd:game-header',
      children: [
        jsx(Button, {
          variant: 'ghost',
          size: 'icon-xs',
          'aria-label': t('game.back'),
          onClick: onBack,
          children: jsx(Codicon, { name: 'arrow-left' }),
        }),
        jsx('span', { className: 'hg-page-header__title', children: row.title }),
        jsx('div', { className: 'hg-grow' }),
        row.url
          ? jsx(Tip, {
              label: t('game.open'),
              children: jsx(Button, {
                variant: 'ghost',
                size: 'icon-xs',
                'aria-label': t('game.open'),
                onClick: () => host.openExternal(row.url),
                children: jsx(Codicon, { name: 'link-external' }),
              }),
            })
          : null,
        jsx(Tip, {
          label: t('game.copy'),
          children: jsx(Button, {
            variant: 'ghost',
            size: 'icon-xs',
            'aria-label': t('game.copy'),
            onClick: copyTitle,
            children: jsx(Codicon, { name: 'copy' }),
          }),
        }),
      ],
    })
  }

  function body() {
    return jsx('div', {
      className: 'hg-scroll',
      children: jsx('div', {
        className: 'hg-content',
        children: jsxs('div', {
          className: 'hg-game',
          children: [
            hero(),
            jsx(GameActions, {
              game: row,
              t,
              onChanged: () => {
                detail.refetch?.()
              },
            }),
            jsx('div', {
              className: 'hg-bento',
              children: sections.map((item) =>
                jsxs(
                  'section',
                  {
                    className: `hg-section hg-section--${item.span}`,
                    children: [
                      jsx('div', {
                        className: 'hg-section__head',
                        children: jsx('h3', {
                          className: 'hg-label',
                          children: t(`blocks.${item.id}`),
                        }),
                      }),
                      jsx('div', {
                        className: 'hg-panel',
                        children: jsx(ErrorBoundary, { t, children: blockFor(item.id) }),
                      }),
                    ],
                  },
                  item.id,
                ),
              ),
            }),
          ],
        }),
      }),
    })
  }

  function hero() {
    const summary = heroSummary({
      meta: meta.data?.[row.slug],
      hltb: hltb.data?.[row.title],
      t,
    })
    const personal = row.personal ?? {}
    const hasPersonal = Boolean(
      personal.note || (personal.tags ?? []).length || personal.queue || personal.completed_at,
    )
    return jsxs('section', {
      className: 'hg-hero',
      children: [
        row.cover
          ? jsx(Cover, {
              alt: row.title,
              priority: true,
              className: 'hg-hero__cover',
              fallbackClassName: 'hg-hero__cover',
              src: row.cover,
            })
          : jsx('div', { className: 'hg-hero__cover' }),
        jsxs('div', {
          className: 'hg-hero__main',
          children: [
            jsx('h1', { className: 'hg-hero__title', children: row.title }),
            jsxs('div', {
              className: 'hg-hero__facts',
              children: [
                ...(row.statuses ?? []).map((status) =>
                  jsx(Badge, { variant: 'outline', children: t(`status.${status}`) }, status),
                ),
                row.rating !== null && row.rating !== undefined
                  ? jsxs('span', {
                      className: 'hg-hero__rating',
                      children: [
                        jsx(Codicon, { name: 'star-full' }),
                        t('library.card_rating', { value: row.rating }),
                      ],
                    })
                  : null,
                row.favorite
                  ? jsx(Badge, { variant: 'secondary', children: t('library.favorite') })
                  : null,
              ],
            }),
            row.franchise ? jsx('div', { className: 'hg-note', children: row.franchise }) : null,
            summary.length
              ? jsx('div', {
                  className: 'hg-hero__summary',
                  children: summary.map((item) => jsx('span', { children: item.text }, item.id)),
                })
              : null,
          ],
        }),
        blocks.includes('personal')
          ? jsx(Tip, {
              label: t('personal.open'),
              children: jsx(Button, {
                variant: 'ghost',
                size: 'icon-sm',
                'aria-label': t('personal.open'),
                'aria-haspopup': 'dialog',
                className: `hg-hero__note${hasPersonal ? ' hg-hero__note--active' : ''}`,
                onClick: () => setPersonalOpen(true),
                children: jsx(Codicon, { name: 'note' }),
              }),
            })
          : null,
      ],
    })
  }

  function blockFor(id) {
    if (id === 'screenshots') {
      return jsx(ScreenshotsBlock, {
        error: steam.error,
        loading: queries.steam && steam.isPending,
        onOpenShot: setShotIndex,
        screenshots: steam.data?.screenshots,
        t,
      })
    }
    if (id === 'steam') {
      return jsx(SteamBlock, {
        data: steam.data,
        error: steam.error,
        loading: queries.steam && steam.isPending,
        locale,
        onRefine: refine,
        showDescription: details.steamDescription,
        showMetacritic: blocks.includes('metacritic'),
        showPrice: config?.prices?.showNative !== false,
        showReviews: details.steamReviews,
        showTags: details.steamTags,
        t,
      })
    }
    if (id === 'backloggd') {
      return jsx(MetaBlock, {
        error: meta.error,
        loading: queries.meta && meta.isPending,
        meta: meta.data?.[row.slug],
        showDistribution: details.metaDistribution,
        showGenres: details.metaGenres,
        t,
      })
    }
    if (id === 'hltb') {
      return jsx(HltbBlock, {
        data: hltb.data?.[row.title],
        error: hltb.error,
        loading: queries.hltb && hltb.isPending,
        t,
      })
    }
    if (id === 'similar') {
      return jsx(SimilarBlock, {
        error: similar.error,
        items: similar.data?.items,
        loading: queries.similar && similar.isPending,
        onOpen: onOpenGame,
        showPlayed: details.similarPlayed,
        t,
      })
    }
    if (id === 'series') {
      return jsx(SeriesBlock, {
        items: series,
        limit: seriesLimit,
        onOpen: onOpenGame,
        t,
      })
    }
    return null
  }
}
