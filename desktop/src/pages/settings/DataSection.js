import { Button, ConfirmDialog, Input, ListRow, useQuery } from '@hermes/plugin-sdk'
import { useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { ID } from '../../const.js'
import { AUTO_SYNC } from '../../lib/settings.js'
import { numberInput, select } from './controls.js'

const CACHE_KINDS = [
  ['library', 'settings.clear_library'],
  ['meta', 'settings.clear_meta'],
  ['steam', 'settings.clear_steam'],
  ['hltb', 'settings.clear_hltb'],
  ['all', 'settings.clear_all'],
]

export function DataSection({ api, config, save, t }) {
  const data = config?.data ?? {}
  const [confirm, setConfirm] = useState(null)
  const diagnostics = useQuery({
    queryKey: [ID, 'diagnostics'],
    queryFn: () => api.diagnostics(),
    staleTime: 30_000,
  })

  const patch = (values) => save({ data: { ...data, ...values } })
  const number = (key, lo, hi) => (event) => {
    const value = Number(event.target.value)
    if (!Number.isFinite(value)) return
    patch({ [key]: Math.max(lo, Math.min(hi, Math.round(value))) })
  }

  const legacy = diagnostics.data?.legacy_plugin

  return jsxs('div', {
    className: 'hg-settings-section',
    children: [
      jsx(ListRow, {
        title: t('settings.auto_sync'),
        action: select(
          data.autoSync ?? 'daily',
          AUTO_SYNC.map((id) => [id, t(`settings.auto_${id}`)]),
          (value) => patch({ autoSync: value }),
        ),
      }),
      jsx(ListRow, {
        title: t('settings.stale_hours'),
        action: jsx(Input, {
          type: 'number',
          min: 1,
          max: 8760,
          value: data.staleAfterHours ?? 168,
          onChange: number('staleAfterHours', 1, 8760),
          className: 'hg-input--num',
        }),
      }),
      jsx(ListRow, {
        title: t('settings.meta_batch'),
        action: jsx(Input, {
          type: 'number',
          min: 1,
          max: 48,
          value: data.metaBatch ?? 24,
          onChange: number('metaBatch', 1, 48),
          className: 'hg-input--num',
        }),
      }),
      jsx(ListRow, {
        title: t('settings.request_delay'),
        action: numberInput({
          value: data.requestDelayMs ?? 500,
          min: 0,
          max: 5000,
          onChange: (value) => patch({ requestDelayMs: value }),
        }),
      }),
      jsx(ListRow, {
        title: t('settings.max_pages'),
        action: numberInput({
          value: data.maxPages ?? 20,
          min: 1,
          max: 100,
          onChange: (value) => patch({ maxPages: value }),
        }),
      }),
      jsxs(ListRow, {
        title: t('settings.cache'),
        action: jsxs('div', {
          className: 'hg-row hg-row--wrap',
          children: CACHE_KINDS.map(([kind, labelKey]) =>
            jsx(
              Button,
              {
                variant: 'secondary',
                size: 'xs',
                onClick: () => setConfirm(kind),
                children: t(labelKey),
              },
              kind,
            ),
          ),
        }),
      }),
      jsx(ListRow, {
        title: t('settings.export_json'),
        action: jsxs('div', {
          className: 'hg-row',
          children: [
            jsx(Button, {
              variant: 'secondary',
              size: 'xs',
              onClick: () => window.open(api.exportUrl('json'), '_blank', 'noopener,noreferrer'),
              children: 'JSON',
            }),
            jsx(Button, {
              variant: 'secondary',
              size: 'xs',
              onClick: () => window.open(api.exportUrl('csv'), '_blank', 'noopener,noreferrer'),
              children: 'CSV',
            }),
          ],
        }),
      }),
      legacy?.present
        ? jsx('p', {
            role: 'status',
            className: 'hg-note',
            children: t('settings.legacy', { path: legacy.path }),
          })
        : null,
      jsx(ConfirmDialog, {
        open: confirm !== null,
        onClose: () => setConfirm(null),
        onConfirm: async () => {
          await api.clearCache(confirm)
          setConfirm(null)
        },
        title: t('settings.confirm_clear', { kind: confirm ?? '' }),
        description: t('settings.confirm_clear_body'),
        confirmLabel: t('settings.clear'),
        destructive: true,
      }),
    ],
  })
}
