import { Button, ConfirmDialog, Input, ListRow, host } from '@hermes/plugin-sdk'
import { useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'

export function AccountSection({ api, config, t }) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [error, setError] = useState(null)
  const account = config?.account ?? {}

  const confirm = async () => {
    const next = value.trim()
    if (!next) return
    setError(null)
    try {
      await api.setAccount(next)
      await api.clearCache('library')
      await api.sync()
      setOpen(false)
      setValue('')
    } catch (exc) {
      setError(String(exc?.message ?? exc))
    }
  }

  return jsxs('div', {
    style: { display: 'grid', gap: '4px' },
    children: [
      jsx(ListRow, {
        title: account.username || '—',
        description: account.display_name || t('onboarding.title'),
        action: jsxs('div', {
          style: { display: 'flex', gap: '6px', flexWrap: 'wrap' },
          children: [
            account.profile_url
              ? jsx(Button, {
                  variant: 'secondary',
                  size: 'xs',
                  onClick: () => host.openExternal(account.profile_url),
                  children: t('settings.open_profile'),
                })
              : null,
            jsx(Button, {
              variant: 'secondary',
              size: 'xs',
              onClick: () => api.sync().catch(() => {}),
              children: t('settings.resync'),
            }),
            jsx(Button, {
              variant: 'ghost',
              size: 'xs',
              onClick: () => setOpen(true),
              children: t('settings.change_account'),
            }),
          ],
        }),
      }),
      jsx(ConfirmDialog, {
        open,
        onClose: () => setOpen(false),
        onConfirm: confirm,
        title: t('settings.change_account'),
        description: t('settings.change_account_body'),
        confirmLabel: t('settings.change_account'),
        busyLabel: t('settings.saving'),
        destructive: true,
        children: jsxs('div', {
          style: { display: 'grid', gap: '6px' },
          children: [
            jsx(Input, {
              value,
              autoFocus: true,
              placeholder: t('onboarding.placeholder'),
              onChange: (event) => setValue(event.target.value),
            }),
            error
              ? jsx('p', {
                  style: { color: 'var(--dt-destructive)', fontSize: '12px', margin: 0 },
                  children: error,
                })
              : null,
          ],
        }),
      }),
    ],
  })
}
