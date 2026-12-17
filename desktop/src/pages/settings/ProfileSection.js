import {
  Badge,
  Button,
  ConfirmDialog,
  ListRow,
  ToggleRow,
  host,
  queryClient,
  useQuery,
} from '@hermes/plugin-sdk'
import { useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { getApi } from '../../api.js'
import { ID } from '../../const.js'
import { SettingsSkeleton } from '../../components/skeletons.js'
import { errorText } from '../../lib/onboarding.js'
import { select } from './controls.js'

export function ProfileSection({ t }) {
  const api = getApi()
  const query = useQuery({
    queryKey: [ID, 'profiles'],
    queryFn: () => api.profiles(),
    staleTime: 5_000,
  })
  const data = query.data
  const profiles = Array.isArray(data?.profiles) ? data.profiles : []
  const linkedId = typeof data?.linked === 'string' ? data.linked : ''
  const linked = profiles.find((item) => item?.id === linkedId) || null
  const targetId = typeof data?.target === 'string' ? data.target : 'backloggd'
  const selectedDefault = profiles.find((item) => item?.id !== data?.current) || profiles[0] || null

  const [selected, setSelected] = useState('')
  const [applyOnLink, setApplyOnLink] = useState(false)
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [dialog, setDialog] = useState(null)

  const selectedId = profiles.some((item) => item?.id === selected)
    ? selected
    : selectedDefault?.id || ''
  const createExists = profiles.some((item) => item?.id === targetId)
  const options = profiles.map((item) => {
    const label = item.title && item.title !== item.id ? `${item.title} (${item.id})` : item.id
    const parts = [label]
    if (item.isCurrent) parts.push(t('settings.profile_current'))
    if (item.isDefault) parts.push(t('settings.profile_default'))
    return [item.id, parts.join(' · ')]
  })

  const warningsText = (warnings) =>
    Array.isArray(warnings) && warnings.length
      ? ` ${t('settings.profile_warnings', { count: warnings.length })}`
      : ''

  const announce = (message) => {
    setNotice(message)
    host.notify?.({ kind: 'info', message })
  }

  const run = async (key, action) => {
    if (busy) return
    setBusy(key)
    setError('')
    setNotice('')
    try {
      await action()
    } catch (err) {
      setError(errorText(t, err))
      await queryClient.invalidateQueries?.({ queryKey: [ID, 'profiles'] })
    } finally {
      setBusy('')
    }
  }

  const refresh = async () => {
    const updated = await api.profiles()
    queryClient.setQueryData?.([ID, 'profiles'], updated)
    return updated
  }

  const create = () =>
    run('create', async () => {
      const updated = await api.createProfile()
      queryClient.setQueryData?.([ID, 'profiles'], updated)
      announce(
        t('settings.profile_created', { profile: targetId }) +
          warningsText(updated?.result?.applied?.warnings),
      )
    })

  const link = () => {
    if (!selectedId) return
    run('link', async () => {
      const updated = await api.linkProfile(selectedId, applyOnLink)
      queryClient.setQueryData?.([ID, 'profiles'], updated)
      announce(
        t('settings.profile_linked_notice', { profile: selectedId }) +
          warningsText(updated?.result?.applied?.warnings),
      )
    })
  }

  const apply = (name) =>
    run('apply', async () => {
      const response = await api.applyProfile(name)
      await refresh()
      announce(t('settings.profile_applied_notice') + warningsText(response?.result?.warnings))
    })

  const unlink = () =>
    run('unlink', async () => {
      const updated = await api.unlinkProfile()
      queryClient.setQueryData?.([ID, 'profiles'], updated)
      announce(t('settings.profile_unlinked'))
    })

  if (query.error) {
    return jsx('p', {
      role: 'alert',
      className: 'hg-error',
      children: errorText(t, query.error),
    })
  }
  if (!data) {
    return jsx(SettingsSkeleton, { t })
  }
  if (data.available === false) {
    return jsx('p', {
      role: 'status',
      className: 'hg-note',
      children: errorText(t, data.error || { code: 'profiles_unavailable' }),
    })
  }

  const linkedName = linked?.title || linkedId
  const linkedBody = jsxs('div', {
    className: 'hg-stack hg-stack--xs',
    children: [
      jsx(ListRow, {
        title: t('settings.profile_librarian'),
        action: jsx(Badge, {
          variant: 'secondary',
          children: t('settings.profile_linked'),
        }),
      }),
      jsx(ListRow, {
        title: linkedName,
        description: [linkedId, linked?.description].filter(Boolean).join(' — '),
        action: jsx(Badge, {
          variant: linked?.personaApplied ? 'secondary' : 'outline',
          children: linked?.personaApplied
            ? t('settings.profile_persona_applied')
            : t('settings.profile_persona_missing'),
        }),
      }),
      linked && !linked.pluginInstalled
        ? jsx('p', { className: 'hg-note', children: t('settings.profile_plugin_missing') })
        : null,
      jsxs('div', {
        className: 'hg-row hg-row--wrap',
        children: [
          jsx(Button, {
            variant: 'secondary',
            size: 'xs',
            disabled: Boolean(busy),
            onClick: () => setDialog({ kind: 'apply', name: linkedId }),
            children: t('settings.profile_apply'),
          }),
          jsx(Button, {
            variant: 'ghost',
            size: 'xs',
            disabled: Boolean(busy),
            onClick: () => setDialog({ kind: 'unlink', name: linkedId }),
            children: t('settings.profile_unlink'),
          }),
        ],
      }),
    ],
  })

  const unlinkedBody = jsxs('div', {
    className: 'hg-stack hg-stack--xs',
    children: [
      jsx(ListRow, {
        title: t('settings.profile_librarian'),
        action: jsx(Badge, {
          variant: 'outline',
          children: t('settings.profile_not_linked'),
        }),
      }),
      jsx('p', { className: 'hg-note', children: t('settings.profile_none') }),
      jsx(ListRow, {
        title: t('settings.profile_create'),
        description: createExists
          ? t('settings.profile_create_exists')
          : t('settings.profile_create_hint'),
        action: createExists
          ? null
          : jsx(Button, {
              variant: 'secondary',
              size: 'xs',
              disabled: Boolean(busy),
              onClick: create,
              children: t('settings.profile_create'),
            }),
      }),
      jsx(ListRow, {
        title: t('settings.profile_select'),
        description: t('settings.profile_link_existing'),
        action: select(selectedId, options, setSelected),
      }),
      jsx(ToggleRow, {
        label: t('settings.profile_apply_on_link'),
        checked: applyOnLink,
        onChange: setApplyOnLink,
      }),
      jsx('p', { className: 'hg-note', children: t('settings.profile_apply_hint') }),
      jsx(Button, {
        variant: 'secondary',
        size: 'xs',
        disabled: !selectedId || Boolean(busy),
        onClick: link,
        children: t('settings.profile_link'),
      }),
    ],
  })

  return jsxs('div', {
    className: 'hg-settings-section',
    children: [
      linkedId ? linkedBody : unlinkedBody,
      error ? jsx('p', { role: 'alert', className: 'hg-error', children: error }) : null,
      notice
        ? jsx('p', {
            role: 'status',
            'aria-live': 'polite',
            className: 'hg-note',
            children: notice,
          })
        : null,
      jsx(ConfirmDialog, {
        open: dialog !== null,
        onClose: () => setDialog(null),
        onConfirm: async () => {
          const current = dialog
          setDialog(null)
          if (!current) return
          if (current.kind === 'apply') await apply(current.name)
          else await unlink()
        },
        title:
          dialog?.kind === 'unlink'
            ? t('settings.profile_confirm_unlink', { profile: dialog?.name || '' })
            : t('settings.profile_confirm_apply', { profile: dialog?.name || '' }),
        description:
          dialog?.kind === 'unlink'
            ? t('settings.profile_confirm_unlink_body')
            : t('settings.profile_confirm_apply_body'),
        confirmLabel:
          dialog?.kind === 'unlink' ? t('settings.profile_unlink') : t('settings.profile_apply'),
        busyLabel: t('settings.saving'),
        destructive: true,
      }),
    ],
  })
}
