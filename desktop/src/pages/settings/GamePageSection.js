import { Input, ListRow, ToggleRow } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { BLOCK_KEYS, SUGGEST_SOURCES } from '../../lib/settings.js'
import { select } from './controls.js'

const BLOCK_LABELS = {
  backloggd: 'blocks.backloggd',
  hltb: 'blocks.hltb',
  steam: 'blocks.steam',
  screenshots: 'blocks.screenshots',
  metacritic: 'blocks.metacritic',
  similar: 'blocks.similar',
  series: 'blocks.series',
  chatButton: 'settings.chat_button',
}

export function GamePageSection({ config, save, t }) {
  const blocks = config?.blocks ?? {}
  const similar = config?.similar ?? {}
  const suggest = config?.suggest ?? {}

  const setBlock = (key, checked) => save({ blocks: { ...blocks, [key]: checked } })
  const setSimilar = (key, value) =>
    save({
      similar: { ...similar, [key]: Math.max(1, Math.min(key === 'limit' ? 24 : 100, value)) },
    })
  const setSuggest = (values) => save({ suggest: { ...suggest, ...values } })

  return jsxs('div', {
    className: 'hg-settings-section',
    children: [
      ...BLOCK_KEYS.filter((key) => BLOCK_LABELS[key]).map((key) =>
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
  })
}
