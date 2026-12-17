import { Button, ConfirmDialog, Input, ListRow, host, queryClient } from '@hermes/plugin-sdk'
import { useState } from 'react'
import { ID } from '../../const.js'
import { jsx, jsxs } from 'react/jsx-runtime'
import { ConnectionCard } from '../../components/ConnectionCard.js'
import { errorText } from '../../lib/onboarding.js'
import { PendingWrites } from '../../components/PendingWrites.js'

export function AccountSection({ api, config, save, t }) {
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
      await queryClient.invalidateQueries?.({ queryKey: [ID] })
      await api.sync()
      await queryClient.invalidateQueries?.({ queryKey: [ID] })
      setOpen(false)
      setValue('')
    } catch (exc) {
      setError(errorText(t, exc))
    }
  }

  return jsxs('div', {
    className: 'hg-stack',
    children: [
      jsx(ConnectionCard, { api, config, save, t }),
      jsx(PendingWrites, { api, t }),
      jsx(ListRow, {
        title: account.username || '—',
        description: account.display_name || t('onboarding.title'),
        action: jsxs('div', {
          className: 'hg-row hg-row--wrap',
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
          className: 'hg-stack hg-stack--xs',
          children: [
            jsx(Input, {
              value,
              autoFocus: true,
              placeholder: t('onboarding.placeholder'),
              onChange: (event) => setValue(event.target.value),
            }),
            error
              ? jsx('p', {
                  className: 'hg-error',
                  children: error,
                })
              : null,
          ],
        }),
      }),
    ],
  })
}
