import {
  Input,
  ListRow,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SegmentedControl,
  ToggleRow,
} from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { PAGE_SIZES, PRESET_IDS, SORT_IDS, presetValues } from '../../lib/settings.js'

export function AppearanceSection({ config, save, t }) {
  const appearance = config?.appearance ?? {}
  const blocks = config?.blocks ?? {}

  const patch = (values) => save({ appearance: { ...appearance, ...values } })
  const number = (key, lo, hi) => (event) => {
    const value = Number(event.target.value)
    if (!Number.isFinite(value)) return
    patch({ [key]: Math.max(lo, Math.min(hi, Math.round(value))) })
  }

  const choosePreset = (preset) => {
    const values = presetValues(preset)
    patch(values ? { preset, ...values } : { preset })
  }

  return jsxs('div', {
    style: { display: 'grid', gap: '2px' },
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
        action: jsx(Input, {
          type: 'number',
          min: 120,
          max: 240,
          value: appearance.cardWidth ?? 160,
          onChange: number('cardWidth', 120, 240),
          style: { width: '90px' },
        }),
      }),
      jsx(ListRow, {
        title: t('settings.gap'),
        action: jsx(Input, {
          type: 'number',
          min: 0,
          max: 32,
          value: appearance.gap ?? 12,
          onChange: number('gap', 0, 32),
          style: { width: '90px' },
        }),
      }),
      jsx(ListRow, {
        title: t('settings.page_size'),
        action: select(
          String(appearance.pageSize ?? 48),
          PAGE_SIZES.map((size) => [String(size), String(size)]),
          (value) => patch({ pageSize: Number(value) }),
        ),
      }),
      jsx(ListRow, {
        title: t('settings.default_sort'),
        action: select(
          appearance.defaultSort ?? 'played',
          SORT_IDS.map((id) => [id, t(`sort.${id}`)]),
          (value) => patch({ defaultSort: value }),
        ),
      }),
      jsx(ListRow, {
        title: t('settings.default_view'),
        action: jsx(SegmentedControl, {
          value: appearance.defaultView ?? 'grid',
          onChange: (value) => patch({ defaultView: value }),
          options: [
            { id: 'grid', label: t('library.view_grid') },
            { id: 'list', label: t('library.view_list') },
          ],
        }),
      }),
      jsx(ToggleRow, {
        label: t('settings.chat_button'),
        checked: blocks.chatButton !== false,
        onChange: (checked) => save({ blocks: { ...blocks, chatButton: checked } }),
      }),
    ],
  })
}

export function select(value, options, onChange) {
  return jsxs(Select, {
    value,
    onValueChange: onChange,
    children: [
      jsx(SelectTrigger, { style: { minWidth: '150px' }, children: jsx(SelectValue, {}) }),
      jsx(SelectContent, {
        children: options.map(([id, label]) => jsx(SelectItem, { value: id, children: label }, id)),
      }),
    ],
  })
}
