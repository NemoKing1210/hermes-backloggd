import { Button, ConfirmDialog, Input, ListRow, queryClient, useQuery } from '@hermes/plugin-sdk'
import { useRef, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { getApi } from '../../api.js'
import { ID } from '../../const.js'
import { ImportPreviewSkeleton } from '../../components/skeletons.js'
import { errorText } from '../../lib/onboarding.js'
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
  const [mode, setMode] = useState('merge')
  const [importText, setImportText] = useState('')
  const [importFormat, setImportFormat] = useState('auto')
  const [preview, setPreview] = useState(null)
  const [importError, setImportError] = useState('')
  const [busy, setBusy] = useState('')
  const [actionError, setActionError] = useState('')
  const [destructive, setDestructive] = useState(null)
  const previewSeq = useRef(0)
  const apiClient = api ?? getApi()

  const diagnostics = useQuery({
    queryKey: [ID, 'diagnostics'],
    queryFn: () => apiClient.diagnostics(),
    staleTime: 30_000,
  })
  const backups = useQuery({
    queryKey: [ID, 'backups'],
    queryFn: () => apiClient.backups(),
    staleTime: 10_000,
  })
  const trash = useQuery({
    queryKey: [ID, 'trash'],
    queryFn: () => apiClient.trash(),
    staleTime: 10_000,
  })

  const patch = (values) => save({ data: { ...data, ...values } })
  const number = (key, lo, hi) => (event) => {
    const value = Number(event.target.value)
    if (!Number.isFinite(value)) return
    patch({ [key]: Math.max(lo, Math.min(hi, Math.round(value))) })
  }

  const refresh = async () => {
    await queryClient.invalidateQueries?.({ queryKey: [ID] })
  }

  const runPreview = async (text, nextMode, format) => {
    const seq = ++previewSeq.current
    setBusy('preview')
    setImportError('')
    setPreview(null)
    try {
      const result = await apiClient.importLibrary({
        data: text,
        mode: nextMode,
        preview: true,
        format,
      })
      if (seq === previewSeq.current) setPreview(result)
    } catch (err) {
      if (seq === previewSeq.current) setImportError(errorText(t, err))
    } finally {
      if (seq === previewSeq.current) setBusy('')
    }
  }

  const onFile = async (event) => {
    const input = event.target
    const file = input.files?.[0]
    input.value = ''
    if (!file) return
    const format = /\.csv$/i.test(file.name || '') ? 'csv' : 'json'
    try {
      const text = await file.text()
      setImportText(text)
      setImportFormat(format)
      await runPreview(text, mode, format)
    } catch (err) {
      setImportError(errorText(t, err))
    }
  }

  const changeMode = (value) => {
    setMode(value)
    if (importText) void runPreview(importText, value, importFormat)
    else setPreview(null)
  }

  const applyImport = async () => {
    if (!importText) return
    setBusy('apply')
    setImportError('')
    try {
      const result = await apiClient.importLibrary({
        data: importText,
        mode,
        preview: false,
        format: importFormat,
      })
      setPreview(result)
      if (result.applied) await refresh()
    } catch (err) {
      setImportError(errorText(t, err))
    } finally {
      setBusy('')
    }
  }

  const runAction = async (kind, action) => {
    setBusy(kind)
    setActionError('')
    try {
      await action()
      await refresh()
    } catch (err) {
      setActionError(errorText(t, err))
    } finally {
      setBusy('')
    }
  }

  const legacy = diagnostics.data?.legacy_plugin
  const corrupt = diagnostics.data?.corrupt_files ?? []
  const backupItems = backups.data?.items ?? []
  const trashItems = trash.data?.items ?? []
  const importErrors = preview?.errors ?? []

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
          className: 'hg-row hg-row--wrap',
          children: [
            jsx(Button, {
              variant: 'secondary',
              size: 'xs',
              onClick: () =>
                window.open(apiClient.exportUrl('json'), '_blank', 'noopener,noreferrer'),
              children: 'JSON',
            }),
            jsx(Button, {
              variant: 'secondary',
              size: 'xs',
              onClick: () =>
                window.open(apiClient.exportUrl('csv'), '_blank', 'noopener,noreferrer'),
              children: 'CSV',
            }),
            jsx(Button, {
              variant: 'secondary',
              size: 'xs',
              onClick: () =>
                window.open(apiClient.wishlistIcsUrl(), '_blank', 'noopener,noreferrer'),
              children: t('settings.export_ics'),
            }),
          ],
        }),
      }),
      jsxs('div', {
        className: 'hg-stack hg-stack--sm',
        children: [
          jsx('span', { className: 'hg-label', children: t('settings.import_title') }),
          jsx('p', { className: 'hg-note', children: t('settings.import_hint') }),
          jsx('textarea', {
            className: 'hg-textarea',
            rows: 4,
            'aria-label': t('settings.import_title'),
            placeholder: t('settings.import_placeholder'),
            value: importText,
            onChange: (event) => {
              setImportText(event.target.value)
              setImportFormat('auto')
              setPreview(null)
            },
          }),
          jsxs('div', {
            className: 'hg-row hg-row--wrap',
            children: [
              jsx('input', {
                type: 'file',
                accept: '.json,.csv,application/json,text/csv',
                'aria-label': t('settings.import_title'),
                onChange: (event) => void onFile(event),
              }),
              select(
                mode,
                [
                  ['merge', t('settings.import_merge')],
                  ['replace', t('settings.import_replace')],
                ],
                changeMode,
              ),
              jsx(Button, {
                variant: 'secondary',
                size: 'xs',
                disabled: busy !== '' || !importText.trim(),
                onClick: () => void runPreview(importText, mode, importFormat),
                children: t('settings.import_preview'),
              }),
              jsx(Button, {
                size: 'xs',
                disabled: busy !== '' || !importText.trim(),
                onClick: () => void applyImport(),
                children: t('settings.import_apply'),
              }),
              jsx(Button, {
                variant: 'ghost',
                size: 'xs',
                onClick: () => {
                  setImportText('')
                  setPreview(null)
                  setImportError('')
                },
                children: t('settings.import_cancel'),
              }),
            ],
          }),
          busy === 'preview'
            ? jsx(ImportPreviewSkeleton, { t })
            : preview
              ? jsxs('div', {
                  className: 'hg-stack hg-stack--xs',
                  children: [
                    jsx('p', {
                      role: 'status',
                      className: 'hg-note',
                      children: preview.applied
                        ? t('settings.import_done')
                        : t('settings.import_summary', {
                            created: preview.created ?? 0,
                            updated: preview.updated ?? 0,
                            skipped: preview.skipped ?? 0,
                          }),
                    }),
                    importErrors.length
                      ? jsxs('div', {
                          className: 'hg-stack hg-stack--xs',
                          children: [
                            jsx('span', {
                              className: 'hg-label',
                              children: t('settings.import_errors'),
                            }),
                            importErrors.map((item, index) =>
                              jsx(
                                'p',
                                {
                                  className: 'hg-error',
                                  children: `${item.title || '#'} — ${errorText(t, item.code)}`,
                                },
                                `${item.index}-${index}`,
                              ),
                            ),
                          ],
                        })
                      : null,
                  ],
                })
              : null,
          importError
            ? jsx('p', { role: 'alert', className: 'hg-error', children: importError })
            : null,
        ],
      }),
      jsxs('div', {
        className: 'hg-stack hg-stack--xs',
        children: [
          jsx('span', { className: 'hg-label', children: t('settings.backups') }),
          backupItems.length
            ? backupItems.map((item) =>
                jsx(
                  ListRow,
                  {
                    title: item.name,
                    description: new Date(item.modified_at).toLocaleString(),
                    action: jsxs('div', {
                      className: 'hg-row',
                      children: [
                        jsx(Button, {
                          variant: 'secondary',
                          size: 'xs',
                          disabled: busy !== '',
                          onClick: () =>
                            setDestructive({
                              title: t('settings.backup_restore'),
                              body: t('settings.backup_restore_body'),
                              run: () =>
                                runAction('restore', () => apiClient.restoreBackup(item.name)),
                            }),
                          children: t('settings.backup_restore'),
                        }),
                        jsx(Button, {
                          variant: 'ghost',
                          size: 'xs',
                          disabled: busy !== '',
                          onClick: () =>
                            setDestructive({
                              title: t('settings.backup_delete'),
                              body: t('settings.backup_delete_body'),
                              run: () =>
                                runAction('delete', () => apiClient.deleteBackup(item.name)),
                            }),
                          children: t('settings.backup_delete'),
                        }),
                      ],
                    }),
                  },
                  item.name,
                ),
              )
            : jsx('p', { className: 'hg-note', children: t('settings.backups_empty') }),
        ],
      }),
      jsxs('div', {
        className: 'hg-stack hg-stack--xs',
        children: [
          jsx('span', { className: 'hg-label', children: t('settings.trash') }),
          trashItems.length
            ? trashItems.map((item) =>
                jsx(
                  ListRow,
                  {
                    title: item.title || item.slug,
                    description: item.deleted_at,
                    action: jsxs('div', {
                      className: 'hg-row',
                      children: [
                        jsx(Button, {
                          variant: 'secondary',
                          size: 'xs',
                          disabled: busy !== '',
                          onClick: () =>
                            setDestructive({
                              title: t('settings.trash_restore'),
                              body: t('settings.trash_restore_body'),
                              run: () =>
                                runAction('restore', () => apiClient.restoreTrash(item.id)),
                            }),
                          children: t('settings.trash_restore'),
                        }),
                        jsx(Button, {
                          variant: 'ghost',
                          size: 'xs',
                          disabled: busy !== '',
                          onClick: () =>
                            setDestructive({
                              title: t('settings.trash_delete'),
                              body: t('settings.trash_delete_body'),
                              run: () => runAction('delete', () => apiClient.deleteTrash(item.id)),
                            }),
                          children: t('settings.trash_delete'),
                        }),
                      ],
                    }),
                  },
                  item.id,
                ),
              )
            : jsx('p', { className: 'hg-note', children: t('settings.trash_empty') }),
        ],
      }),
      jsxs('div', {
        className: 'hg-stack hg-stack--xs',
        children: [
          jsx('span', { className: 'hg-label', children: t('settings.corrupt_files') }),
          corrupt.length
            ? jsx('p', { className: 'hg-note', children: corrupt.join(', ') })
            : jsx('p', { className: 'hg-note', children: '—' }),
        ],
      }),
      diagnostics.error
        ? jsx('p', {
            role: 'alert',
            className: 'hg-error',
            children: errorText(t, diagnostics.error),
          })
        : null,
      actionError
        ? jsx('p', { role: 'alert', className: 'hg-error', children: actionError })
        : null,
      legacy?.present
        ? jsx('p', {
            role: 'status',
            className: 'hg-note',
            children: t('settings.legacy', { path: legacy.path }),
          })
        : null,
      jsx(ConfirmDialog, {
        open: destructive !== null,
        onClose: () => setDestructive(null),
        onConfirm: async () => {
          const action = destructive
          setDestructive(null)
          if (action) await action.run()
        },
        title: destructive?.title ?? '',
        description: destructive?.body ?? '',
        confirmLabel: destructive?.title ?? '',
        busyLabel: t('settings.saving'),
        destructive: true,
      }),
      jsx(ConfirmDialog, {
        open: confirm !== null,
        onClose: () => setConfirm(null),
        onConfirm: async () => {
          try {
            await apiClient.clearCache(confirm)
          } catch (err) {
            setActionError(errorText(t, err))
          } finally {
            setConfirm(null)
            await refresh()
          }
        },
        title: t('settings.confirm_clear', { kind: confirm ?? '' }),
        description: t('settings.confirm_clear_body'),
        confirmLabel: t('settings.clear'),
        destructive: true,
      }),
    ],
  })
}
