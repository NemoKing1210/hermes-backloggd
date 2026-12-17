import { Button, queryClient, useQuery } from '@hermes/plugin-sdk'
import { useEffect, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { ID } from '../const.js'
import { errorText } from '../lib/onboarding.js'
import { pendingStatusKey, pendingText } from '../lib/writes.js'

export function PendingWrites({ api, t, compact = false, onChanged }) {
  const pending = useQuery({
    queryKey: [ID, 'pending'],
    queryFn: () => api.pending(),
    staleTime: 5_000,
  })
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const items = pending.data?.items ?? []
  const open = items.filter((item) => item.status === 'pending')
  const refetch = pending.refetch
  useEffect(() => {
    if (!refetch) return undefined
    const id = window.setInterval(() => refetch(), 5000)
    return () => window.clearInterval(id)
  }, [refetch])

  const act = async (id, action) => {
    setBusy(id)
    setError('')
    try {
      if (action === 'approve') await api.approvePending(id)
      else await api.rejectPending(id)
      await queryClient.invalidateQueries?.({ queryKey: [ID] })
      onChanged?.()
    } catch (err) {
      setError(errorText(t, err))
      await queryClient.invalidateQueries?.({ queryKey: [ID, 'pending'] })
    } finally {
      setBusy('')
    }
  }

  if (!open.length && compact) return null

  const itemRow = (item) =>
    jsxs(
      'div',
      {
        className: 'hg-pending__item',
        children: [
          jsxs('div', {
            className: 'hg-grow hg-stack hg-stack--xs',
            children: [
              jsx('span', { className: 'hg-pending__text', children: pendingText(t, item) }),
              item.status !== 'pending'
                ? jsx('span', {
                    className: 'hg-note',
                    children: t(pendingStatusKey(item.status)),
                  })
                : item.expires_at
                  ? jsx('span', {
                      className: 'hg-note',
                      children: t('settings.pending_expires', { when: item.expires_at }),
                    })
                  : null,
            ],
          }),
          item.status === 'pending'
            ? jsxs('div', {
                className: 'hg-pending__actions hg-row',
                children: [
                  jsx(Button, {
                    type: 'button',
                    variant: 'secondary',
                    size: 'xs',
                    disabled: Boolean(busy),
                    onClick: () => act(item.id, 'approve'),
                    children: t('settings.pending_approve'),
                  }),
                  jsx(Button, {
                    type: 'button',
                    variant: 'ghost',
                    size: 'xs',
                    disabled: Boolean(busy),
                    onClick: () => act(item.id, 'reject'),
                    children: t('settings.pending_reject'),
                  }),
                ],
              })
            : null,
        ],
      },
      item.id,
    )

  if (compact) {
    return jsxs('div', {
      className: 'hg-pending hg-pending--compact',
      role: 'status',
      children: [
        jsx('span', {
          className: 'hg-pending__text',
          children: t('writes.pending_banner', { count: open.length }),
        }),
        itemRow(open[0]),
        error ? jsx('p', { className: 'hg-error', role: 'alert', children: error }) : null,
      ],
    })
  }

  return jsxs('div', {
    className: 'hg-pending hg-stack hg-stack--sm',
    children: [
      jsx('h3', { className: 'hg-label', children: t('settings.pending_title') }),
      error ? jsx('p', { className: 'hg-error', role: 'alert', children: error }) : null,
      items.length
        ? jsx('div', {
            className: 'hg-stack hg-stack--xs',
            children: items.map(itemRow),
          })
        : jsx('p', { className: 'hg-note', children: t('settings.pending_empty') }),
    ],
  })
}
