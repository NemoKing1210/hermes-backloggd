import { Badge, Button, host } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { confidenceLabel, priceParts } from '../../lib/blocks.js'
import { Chip, Note, Skeleton } from './MetaBlock.js'

export function SteamBlock({
  data,
  error,
  loading,
  locale,
  onOpenShot,
  onRefine,
  showMetacritic = true,
  showScreenshots = true,
  t,
}) {
  if (loading) return jsx(Skeleton, {})
  if (error) return jsx(Note, { text: t('errors.steam_unavailable') })
  if (!data || !data.available) return jsx(Note, { text: t('steam.empty') })

  const { native, converted } = priceParts(data, locale)
  const level = confidenceLabel(data.match)
  const reviews = data.reviews ?? {}
  const total = Number(reviews.total_reviews ?? 0)
  const positive = Number(reviews.total_positive ?? 0)

  return jsxs('div', {
    style: { display: 'grid', gap: '10px' },
    children: [
      jsxs('div', {
        style: { display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' },
        children: [
          jsx('strong', { style: { fontSize: '13px' }, children: data.name }),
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
      jsxs('div', {
        style: { display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'baseline' },
        children: [
          data.price === 0
            ? jsx('span', { style: { fontWeight: 600 }, children: t('steam.free') })
            : native
              ? jsx('span', { style: { fontWeight: 600 }, children: native })
              : null,
          data.discount
            ? jsx(Badge, {
                variant: 'secondary',
                children: t('steam.discount', { percent: data.discount }),
              })
            : null,
          converted
            ? jsx('span', {
                style: { fontSize: '11px', color: 'var(--ui-text-tertiary)' },
                children: t('steam.converted', {
                  amount: converted,
                  rate: data.fx.rate,
                  date: data.fx.date,
                  source: data.fx.source,
                }),
              })
            : null,
        ],
      }),
      jsxs('div', {
        style: { display: 'flex', flexWrap: 'wrap', gap: '8px', fontSize: '12px' },
        children: [
          total
            ? jsx('span', {
                children: t('steam.reviews', {
                  percent: Math.round((positive / total) * 100),
                  total,
                }),
              })
            : null,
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
      data.description
        ? jsx('p', {
            style: { margin: 0, fontSize: '12px', color: 'var(--ui-text-tertiary)' },
            children: data.description,
          })
        : null,
      data.genres?.length || data.categories?.length || data.tags?.length
        ? jsxs('div', {
            style: { display: 'flex', gap: '4px', flexWrap: 'wrap' },
            children: [
              ...(data.genres ?? []).map((item) => jsx(Chip, { children: item }, `g:${item}`)),
              ...(data.categories ?? []).map((item) => jsx(Chip, { children: item }, `c:${item}`)),
              ...(data.tags ?? [])
                .slice(0, 12)
                .map((item) => jsx(Chip, { children: item }, `t:${item}`)),
            ],
          })
        : null,
      showScreenshots && data.screenshots?.length
        ? jsx('div', {
            style: {
              display: 'grid',
              gap: '6px',
              gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
            },
            children: data.screenshots.slice(0, 6).map((shot, index) =>
              jsx(
                'img',
                {
                  src: shot.thumbnail,
                  alt: '',
                  loading: 'lazy',
                  onClick: () => (onOpenShot ? onOpenShot(index) : host.openExternal(shot.full)),
                  style: {
                    width: '100%',
                    aspectRatio: '16 / 9',
                    objectFit: 'cover',
                    borderRadius: '4px',
                    cursor: 'zoom-in',
                  },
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
