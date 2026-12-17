import { Button, ConfirmDialog, Input, ListRow, queryClient, useQuery } from '@hermes/plugin-sdk'
import { useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { ID } from '../const.js'
import { errorText } from '../lib/onboarding.js'
import { WRITE_STATUSES } from '../lib/writes.js'

export function ConnectionCard({ api, config, save, t }) {
  const auth = useQuery({
    queryKey: [ID, 'auth'],
    queryFn: () => api.auth(),
    staleTime: 15_000,
  })
  const [cookie, setCookie] = useState('')
  const [addTitle, setAddTitle] = useState('')
  const [addStatus, setAddStatus] = useState('completed')
  const [addBusy, setAddBusy] = useState(false)
  const [addError, setAddError] = useState('')
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [confirmOpen, setConfirmOpen] = useState(false)
  const data = auth.data
  const connected = Boolean(data?.connected)
  const confirmBots = Boolean(config?.writes?.confirmBots)

  const refresh = async () => {
    await queryClient.invalidateQueries?.({ queryKey: [ID] })
  }

  const run = async (kind, action) => {
    setBusy(kind)
    setError('')
    try {
      await action()
      await refresh()
      return true
    } catch (err) {
      setError(errorText(t, err))
      await refresh()
      return false
    } finally {
      setBusy('')
    }
  }

  const connectManual = async () => {
    if (!cookie.trim()) return
    const ok = await run('manual', () => api.connectManual(cookie))
    if (ok) setCookie('')
  }

  const toggleConfirm = (checked) => {
    save?.({ writes: { confirmBots: Boolean(checked) } })
  }

  const addGame = async () => {
    const query = addTitle.trim()
    if (!query) return
    setAddBusy(true)
    setAddError('')
    try {
      await api.write({ operation: 'add', game: query, fields: { status: addStatus } })
      setAddTitle('')
      await refresh()
    } catch (err) {
      setAddError(errorText(t, err))
    } finally {
      setAddBusy(false)
    }
  }

  return jsxs('div', {
    className: 'hg-connection hg-stack hg-stack--sm',
    children: [
      jsx(ListRow, {
        title: t('settings.connection_title'),
        description: connected
          ? `${t('settings.connection_connected')} ${data.username || ''} · ${
              data.source === 'browser'
                ? t('settings.connection_source_browser')
                : t('settings.connection_source_manual')
            }`
          : t('settings.connection_disconnected'),
        ...(connected && data?.last_validated_at
          ? [
              jsx('span', {
                className: 'hg-note',
                children: `${t('settings.connection_last_validated')}: ${data.last_validated_at}`,
              }),
            ]
          : []),
        action: jsxs('div', {
          className: 'hg-connection__actions hg-row hg-row--wrap',
          children: [
            jsx(Button, {
              type: 'button',
              variant: 'secondary',
              size: 'xs',
              disabled: Boolean(busy) || data?.browserAvailable === false,
              onClick: () => run('browser', () => api.connectBrowser()),
              children: t('settings.connection_browser_button'),
            }),
            connected
              ? jsx(Button, {
                  type: 'button',
                  variant: 'ghost',
                  size: 'xs',
                  disabled: Boolean(busy),
                  onClick: () => setConfirmOpen(true),
                  children: t('settings.connection_disconnect'),
                })
              : null,
          ],
        }),
      }),
      jsxs('div', {
        className: 'hg-field',
        children: [
          jsx('span', { className: 'hg-label', children: t('settings.connection_manual_label') }),
          jsxs('div', {
            className: 'hg-connection__actions hg-row',
            children: [
              jsx(Input, {
                type: 'password',
                autoComplete: 'off',
                'aria-label': t('settings.connection_manual_label'),
                value: cookie,
                placeholder: t('settings.connection_manual_placeholder'),
                onChange: (event) => setCookie(event.target.value),
              }),
              jsx(Button, {
                type: 'button',
                variant: 'secondary',
                size: 'xs',
                disabled: Boolean(busy) || !cookie.trim(),
                onClick: connectManual,
                children: t('settings.connection_manual_button'),
              }),
            ],
          }),
        ],
      }),
      jsxs('label', {
        className: 'hg-field',
        children: [
          jsxs('span', {
            className: 'hg-check-row',
            children: [
              jsx('input', {
                type: 'checkbox',
                checked: confirmBots,
                onChange: (event) => toggleConfirm(event.target.checked),
              }),
              jsx('span', { children: t('settings.connection_confirm_bots') }),
            ],
          }),
          jsx('span', {
            className: 'hg-note',
            children: t('settings.connection_confirm_bots_body'),
          }),
        ],
      }),
      connected
        ? jsxs('div', {
            className: 'hg-field',
            children: [
              jsx('span', { className: 'hg-label', children: t('writes.op_add') }),
              jsxs('div', {
                className: 'hg-connection__actions hg-row hg-row--wrap',
                children: [
                  jsx(Input, {
                    value: addTitle,
                    disabled: addBusy,
                    placeholder: t('writes.add_game_placeholder'),
                    'aria-label': t('writes.add_game_placeholder'),
                    onChange: (event) => setAddTitle(event.target.value),
                  }),
                  jsx('select', {
                    className: 'hg-select',
                    value: addStatus,
                    disabled: addBusy,
                    'aria-label': t('writes.label_status'),
                    onChange: (event) => setAddStatus(event.target.value),
                    children: WRITE_STATUSES.map((status) =>
                      jsx('option', { value: status, children: t(`status.${status}`) }, status),
                    ),
                  }),
                  jsx(Button, {
                    type: 'button',
                    variant: 'secondary',
                    size: 'xs',
                    disabled: addBusy || !addTitle.trim(),
                    onClick: addGame,
                    children: t('writes.op_add'),
                  }),
                ],
              }),
              addError
                ? jsx('p', { className: 'hg-error', role: 'alert', children: addError })
                : null,
            ],
          })
        : null,
      error ? jsx('p', { className: 'hg-error', role: 'alert', children: error }) : null,
      jsx(ConfirmDialog, {
        open: confirmOpen,
        onClose: () => setConfirmOpen(false),
        onConfirm: async () => {
          await run('disconnect', () => api.disconnectAuth())
          setConfirmOpen(false)
        },
        title: t('settings.connection_disconnect'),
        description: t('settings.connection_disconnect_body'),
        confirmLabel: t('settings.connection_disconnect'),
        busyLabel: t('settings.saving'),
        destructive: true,
      }),
    ],
  })
}
