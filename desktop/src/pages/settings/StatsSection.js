import { ListRow, ToggleRow } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { STATS_CARD_IDS } from '../../lib/options.js'
import { Group, numberInput } from './controls.js'

const LIMITS = [
  { key: 'topCount', label: 'settings.stats_top_count', min: 1, max: 10, fallback: 6 },
  { key: 'genreCount', label: 'settings.stats_genre_count', min: 1, max: 24, fallback: 12 },
  { key: 'yearCount', label: 'settings.stats_year_count', min: 1, max: 24, fallback: 12 },
  { key: 'seriesCount', label: 'settings.stats_series_count', min: 1, max: 24, fallback: 12 },
]

export function StatsSection({ config, save, t }) {
  const stats = config?.stats ?? {}
  const hiddenList = stats.hidden ?? []
  const hidden = new Set(hiddenList)

  const toggle = (id, checked) => {
    const next = checked ? hiddenList.filter((entry) => entry !== id) : [...hiddenList, id]
    save({ stats: { ...stats, hidden: next } })
  }
  const setLimit = (key, value) => save({ stats: { ...stats, [key]: value } })

  return jsxs('div', {
    className: 'hg-settings-section',
    children: [
      jsxs(Group, {
        title: t('settings.group_cards'),
        children: STATS_CARD_IDS.map((id) =>
          jsx(
            ToggleRow,
            {
              label: t(id === 'tiles' ? 'settings.stats_tiles' : `stats.${id}`),
              checked: !hidden.has(id),
              onChange: (checked) => toggle(id, checked),
            },
            id,
          ),
        ),
      }),
      jsxs(Group, {
        title: t('settings.group_limits'),
        children: LIMITS.map((limit) =>
          jsx(
            ListRow,
            {
              title: t(limit.label),
              action: numberInput({
                value: stats[limit.key] ?? limit.fallback,
                min: limit.min,
                max: limit.max,
                onChange: (value) => setLimit(limit.key, value),
              }),
            },
            limit.key,
          ),
        ),
      }),
    ],
  })
}
