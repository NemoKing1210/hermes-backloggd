import { Input, ListRow, ToggleRow } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { BLOCK_DETAIL_KEYS } from '../../lib/options.js'
import { BLOCK_KEYS, SUGGEST_SOURCES } from '../../lib/settings.js'
import { Group, numberInput, select } from './controls.js'

const BLOCK_LABELS = {
  backloggd: 'blocks.backloggd',
  hltb: 'blocks.hltb',
  steam: 'blocks.steam',
  screenshots: 'blocks.screenshots',
  metacritic: 'blocks.metacritic',
  similar: 'blocks.similar',
  series: 'blocks.series',
  personal: 'blocks.personal',
  chatButton: 'settings.chat_button',
}

const DETAIL_LABELS = {
  steamReviews: 'settings.steam_reviews',
  steamTags: 'settings.steam_tags',
  steamDescription: 'settings.steam_description',
  metaGenres: 'settings.meta_genres',
  metaDistribution: 'settings.meta_distribution',
  similarPlayed: 'settings.similar_played',
}

export function GamePageSection({ config, save, t }) {
  const blocks = config?.blocks ?? {}
  const details = blocks.details ?? {}
  const similar = config?.similar ?? {}
  const series = config?.series ?? { limit: 0 }
  const suggest = config?.suggest ?? {}

  const setBlock = (key, checked) => save({ blocks: { ...blocks, [key]: checked } })
  const setDetail = (key, checked) =>
    save({ blocks: { ...blocks, details: { ...details, [key]: checked } } })
  const setSimilar = (key, value) =>
    save({
      similar: { ...similar, [key]: Math.max(1, Math.min(key === 'limit' ? 24 : 100, value)) },
    })
  const setSeriesLimit = (limit) => save({ series: { ...series, limit } })
  const setSuggest = (values) => save({ suggest: { ...suggest, ...values } })

  return jsxs('div', {
    className: 'hg-settings-section',
    children: [
      jsxs(Group, {
        title: t('settings.blocks'),
        children: BLOCK_KEYS.filter((key) => BLOCK_LABELS[key]).map((key) =>
          jsx(
            ToggleRow,
            {
              label: t(BLOCK_LABELS[key]),
              checked: blocks[key] !== false,
              onChange: (checked) => setBlock(key, checked),
            },
            key,
          ),
        ),
      }),
      jsxs(Group, {
        title: t('settings.group_block_details'),
        children: BLOCK_DETAIL_KEYS.map((key) =>
          jsx(
            ToggleRow,
            {
              label: t(DETAIL_LABELS[key]),
              checked: details[key] !== false,
              onChange: (checked) => setDetail(key, checked),
            },
            key,
          ),
        ),
      }),
      jsxs(Group, {
        title: t('blocks.similar'),
        children: [
          jsx(ListRow, {
            title: t('settings.similar_limit'),
            action: jsx(Input, {
              type: 'number',
              min: 1,
              max: 24,
              value: similar.limit ?? 8,
              onChange: (event) => setSimilar('limit', Number(event.target.value)),
              className: 'hg-input--num',
            }),
          }),
          jsx(ListRow, {
            title: t('settings.similar_min'),
            action: jsx(Input, {
              type: 'number',
              min: 1,
              max: 100,
              value: similar.minScore ?? 10,
              onChange: (event) => setSimilar('minScore', Number(event.target.value)),
              className: 'hg-input--num',
            }),
          }),
        ],
      }),
      jsxs(Group, {
        title: t('blocks.series'),
        children: jsx(ListRow, {
          title: t('settings.series_limit'),
          action: numberInput({
            value: series.limit ?? 0,
            min: 0,
            max: 50,
            onChange: setSeriesLimit,
          }),
        }),
      }),
      jsxs(Group, {
        title: t('app.what_to_play'),
        children: [
          jsx(ListRow, {
            title: t('settings.suggest_source'),
            action: select(
              suggest.source ?? 'both',
              SUGGEST_SOURCES.map((id) => [id, t(`settings.source_${id}`)]),
              (value) => setSuggest({ source: value }),
            ),
          }),
          jsx(ListRow, {
            title: t('settings.suggest_limit'),
            action: jsx(Input, {
              type: 'number',
              min: 1,
              max: 10,
              value: suggest.limit ?? 5,
              onChange: (event) => setSuggest({ limit: Number(event.target.value) }),
              className: 'hg-input--num',
            }),
          }),
        ],
      }),
    ],
  })
}
