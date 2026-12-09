import { Badge, Button, Skeleton, host } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { confidenceLabel, priceParts } from '../../lib/blocks.js'
import { Note } from './MetaBlock.js'

export function SteamBlock({
  data,
  error,
  loading,
  locale,
  onOpenShot,
  onRefine,
  showDescription = true,
  showMetacritic = true,
  showPrice = true,
  showReviews = true,
  showScreenshots = true,
  showTags = true,
  t,
}) {
  if (loading) return jsx(Skeleton, { style: { height: '120px' } })
  if (error) return jsx(Note, { text: t('errors.steam_unavailable') })
  if (!data || !data.available) return jsx(Note, { text: t('steam.empty') })

  const { native, converted } = priceParts(data, locale)
  const level = confidenceLabel(data.match)
  const reviews = data.reviews ?? {}
  const total = Number(reviews.total_reviews ?? 0)
  const positive = Number(reviews.total_positive ?? 0)
  const positiveShare = total ? Math.round((positive / total) * 100) : 0
  const priceContent = [
    showPrice
      ? data.price === 0
        ? jsx('span', { className: 'hg-price__native', children: t('steam.free') })
        : native
          ? jsx('span', { className: 'hg-price__native', children: native })
          : null
      : null,
    showPrice && data.discount
      ? jsx(Badge, {
          variant: 'secondary',
          children: t('steam.discount', { percent: data.discount }),
        })
      : null,
    converted
      ? jsx('span', {
          className: 'hg-note',
          children: t('steam.converted', {
            amount: converted,
            rate: data.fx.rate,
            date: data.fx.date,
            source: data.fx.source,
          }),
        })
      : null,
  ].filter(Boolean)

  return jsxs('div', {
    className: 'hg-stack hg-stack--sm',
    children: [
      jsxs('div', {
        className: 'hg-row hg-row--wrap',
        children: [
          jsx('strong', { children: data.name }),
          jsx(Badge, { variant: 'outline', children: t('steam.appid', { appid: data.appid }) }),
          jsx(Badge, {
            variant: 'secondary',
            children: t('steam.region', { region: data.region }),
          }),
          jsx(Badge, {
            variant: level === 'high' ? 'secondary' : 'outline',
            title: t('steam.confidence', { level: t(`steam.confidence_${level}`) }),
            children: t(`steam.confidence_${level}`),
          }),
        ],
      }),
      priceContent.length
        ? jsxs('div', {
            className: 'hg-price',
            children: priceContent,
          })
        : null,
      showReviews && total
        ? jsxs('div', {
            className: 'hg-meter',
            children: [
              jsx('span', {
                className: 'hg-note',
                children: t('steam.reviews', { percent: positiveShare, total }),
              }),
              jsx('div', {
                className: 'hg-meter__track',
                role: 'img',
                'aria-label': t('steam.reviews', { percent: positiveShare, total }),
                children: jsx('div', {
                  className: 'hg-meter__fill',
                  style: { width: `${positiveShare}%` },
                }),
              }),
            ],
          })
        : null,
      jsx('div', {
        className: 'hg-row hg-row--wrap hg-note',
        children: [
          showMetacritic && data.metacritic
            ? jsx('span', { children: t('steam.metacritic', { score: data.metacritic }) })
            : null,
          data.release
            ? jsx('span', { children: t('steam.release', { date: data.release }) })
            : null,
          data.developer
            ? jsx('span', { children: t('steam.developer', { name: data.developer }) })
            : null,
          data.owners ? jsx('span', { children: t('steam.owners', { range: data.owners }) }) : null,
          data.average_playtime
            ? jsx('span', {
                children: t('steam.playtime', { hours: Math.round(data.average_playtime / 60) }),
              })
            : null,
        ],
      }),
      showDescription && data.description
        ? jsx('p', { className: 'hg-note', children: data.description })
        : null,
      showTags && (data.genres?.length || data.categories?.length || data.tags?.length)
        ? jsx('div', {
            className: 'hg-chips',
            children: [
              ...(data.genres ?? []).map((item) =>
                jsx(Badge, { variant: 'outline', children: item }, `g:${item}`),
              ),
              ...(data.categories ?? []).map((item) =>
                jsx(Badge, { variant: 'outline', children: item }, `c:${item}`),
              ),
              ...(data.tags ?? [])
                .slice(0, 12)
                .map((item) => jsx(Badge, { variant: 'outline', children: item }, `t:${item}`)),
            ],
          })
        : null,
      showScreenshots && data.screenshots?.length
        ? jsx('div', {
            className: 'hg-shots',
            children: data.screenshots.slice(0, 6).map((shot, index) =>
              jsx(
                'button',
                {
                  type: 'button',
                  className: 'hg-shot-button',
                  'aria-label': `${t('blocks.screenshots')} ${index + 1}`,
                  onClick: () => (onOpenShot ? onOpenShot(index) : host.openExternal(shot.full)),
                  children: jsx('img', {
                    src: shot.thumbnail,
                    alt: '',
                    loading: 'lazy',
                    className: 'hg-shot',
                  }),
                },
                index,
              ),
            ),
          })
        : null,
      onRefine
        ? jsx(Button, {
            variant: 'ghost',
            size: 'xs',
            onClick: onRefine,
            children: t('steam.refine'),
          })
        : null,
    ],
  })
}
