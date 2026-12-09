import { ListRow, SegmentedControl, ToggleRow } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { cardFlags } from '../../lib/cards.js'
import { sectionOrder } from '../../lib/filters.js'
import {
  CARD_KEYS,
  COVER_RATIOS,
  PAGE_SIZES,
  PRESET_IDS,
  SECTIONS,
  SORT_IDS,
} from '../../lib/options.js'
import { clearPrefs } from '../../lib/prefs.js'
import { presetValues } from '../../lib/settings.js'
import { Group, numberInput, select } from './controls.js'
import { OrderList } from './OrderList.js'

const CARD_LABELS = {
  title: 'settings.show_title',
  rating: 'settings.show_rating',
  favorite: 'settings.show_favorite',
  status: 'settings.show_status',
  community: 'settings.show_community',
}

export function LibrarySection({ config, save, t, ctx }) {
  const appearance = config?.appearance ?? {}
  const cards = config?.cards ?? {}
  const sections = appearance.sections ?? {}
  const hiddenList = sections.hidden ?? []
  const hidden = new Set(hiddenList)
  const flags = cardFlags(config)

  const patchAppearance = (values) => save({ appearance: { ...appearance, ...values } })
  const layout = (values) => save({ appearance: { ...appearance, preset: 'custom', ...values } })
  const patchCards = (values) => save({ cards: { ...cards, ...values } })

  const choosePreset = (preset) => {
    const values = presetValues(preset)
    layout(values ? { preset, ...values } : { preset })
    if (values) clearPrefs(ctx?.storage, ['limit'])
  }

  const order = sectionOrder(config)
  const orderItems = [
    { id: 'all', label: t('sections.all'), visible: true },
    ...order.map((id) => ({ id, label: t(`sections.${id}`), visible: !hidden.has(id) })),
  ]

  const toggleSection = (id) => {
    const next = hidden.has(id) ? hiddenList.filter((entry) => entry !== id) : [...hiddenList, id]
    patchAppearance({ sections: { ...sections, hidden: next } })
  }

  const moveSection = (id, direction) => {
    const next = sectionOrder(config)
    const index = next.indexOf(id)
    const target = index + direction
    if (index < 0 || target < 0 || target >= next.length) return
    ;[next[index], next[target]] = [next[target], next[index]]
    patchAppearance({ sections: { ...sections, order: next } })
  }

  const storedDefault = appearance.defaultSection ?? 'all'
  const defaultSection =
    hidden.has(storedDefault) || !SECTIONS.includes(storedDefault) ? 'all' : storedDefault
  const defaultSectionOptions = SECTIONS.filter((id) => id === 'all' || !hidden.has(id)).map(
    (id) => [id, t(`sections.${id}`)],
  )

  return jsxs('div', {
    className: 'hg-settings-section',
    children: [
      jsxs(Group, {
        title: t('settings.group_layout'),
        children: [
          jsx(ListRow, {
            title: t('settings.preset'),
            action: jsx(SegmentedControl, {
              value: appearance.preset ?? 'default',
              onChange: choosePreset,
              options: PRESET_IDS.map((id) => ({ id, label: t(`settings.preset_${id}`) })),
            }),
          }),
          jsx(ListRow, {
            title: t('settings.card_width'),
            action: numberInput({
              value: appearance.cardWidth ?? 160,
              min: 120,
              max: 240,
              onChange: (value) => layout({ cardWidth: value }),
            }),
          }),
          jsx(ListRow, {
            title: t('settings.gap'),
            action: numberInput({
              value: appearance.gap ?? 12,
              min: 0,
              max: 32,
              onChange: (value) => layout({ gap: value }),
            }),
          }),
          jsx(ListRow, {
            title: t('settings.card_radius'),
            action: numberInput({
              value: appearance.cardRadius ?? 8,
              min: 0,
              max: 20,
              onChange: (value) => layout({ cardRadius: value }),
            }),
          }),
          jsx(ListRow, {
            title: t('settings.cover_radius'),
            action: numberInput({
              value: appearance.coverRadius ?? 4,
              min: 0,
              max: 20,
              onChange: (value) => layout({ coverRadius: value }),
            }),
          }),
          jsx(ListRow, {
            title: t('settings.cover_ratio'),
            action: jsx(SegmentedControl, {
              value: appearance.coverRatio ?? 'poster',
              onChange: (value) => layout({ coverRatio: value }),
              options: COVER_RATIOS.map((id) => ({ id, label: t(`settings.cover_${id}`) })),
            }),
          }),
        ],
      }),
      jsxs(Group, {
        title: t('settings.group_cards'),
        children: CARD_KEYS.map((key) =>
          jsx(
            ToggleRow,
            {
              label: t(CARD_LABELS[key]),
              checked: flags[key],
              onChange: (checked) => patchCards({ [key]: checked }),
            },
            key,
          ),
        ),
      }),
      jsxs(Group, {
        title: t('settings.group_sidebar'),
        children: [
          jsx(ToggleRow, {
            label: t('settings.show_counts'),
            checked: appearance.showSectionCounts !== false,
            onChange: (checked) => patchAppearance({ showSectionCounts: checked }),
          }),
          jsx(ToggleRow, {
            label: t('settings.hide_empty'),
            checked: Boolean(appearance.hideEmptySections),
            onChange: (checked) => patchAppearance({ hideEmptySections: checked }),
          }),
          jsx('p', { className: 'hg-note', children: t('settings.sections_hint') }),
          jsx(OrderList, { items: orderItems, onMove: moveSection, onToggle: toggleSection, t }),
        ],
      }),
      jsxs(Group, {
        title: t('settings.group_defaults'),
        children: [
          jsx(ListRow, {
            title: t('settings.page_size'),
            action: select(
              String(appearance.pageSize ?? 48),
              PAGE_SIZES.map((size) => [String(size), String(size)]),
              (value) => {
                layout({ pageSize: Number(value) })
                clearPrefs(ctx?.storage, ['limit'])
              },
            ),
          }),
          jsx(ListRow, {
            title: t('settings.default_section'),
            action: select(defaultSection, defaultSectionOptions, (value) =>
              patchAppearance({ defaultSection: value }),
            ),
          }),
          jsx(ListRow, {
            title: t('settings.default_sort'),
            action: select(
              appearance.defaultSort ?? 'played',
              SORT_IDS.map((id) => [id, t(`sort.${id}`)]),
              (value) => {
                patchAppearance({ defaultSort: value })
                clearPrefs(ctx?.storage, ['sort'])
              },
            ),
          }),
          jsx(ListRow, {
            title: t('settings.default_view'),
            action: jsx(SegmentedControl, {
              value: appearance.defaultView ?? 'grid',
              onChange: (value) => {
                patchAppearance({ defaultView: value })
                clearPrefs(ctx?.storage, ['view'])
              },
              options: [
                { id: 'grid', label: t('library.view_grid') },
                { id: 'list', label: t('library.view_list') },
              ],
            }),
          }),
          jsx('p', { className: 'hg-note', children: t('settings.defaults_hint') }),
        ],
      }),
    ],
  })
}
