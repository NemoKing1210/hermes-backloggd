import {
  Badge,
  Button,
  Input,
  ListRow,
  SegmentedControl,
  ToggleRow,
  host,
  queryClient,
  useI18n,
  useQuery,
} from '@hermes/plugin-sdk'
import { useEffect, useRef, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { getApi } from '../../api.js'
import { ID } from '../../const.js'
import { errorText } from '../../lib/onboarding.js'
import { select } from './controls.js'

const TIME_RE = /^(?:[01]\d|2[0-3]):[0-5]\d$/

function weekdayName(locale, index) {
  try {
    return new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(new Date(2024, 0, 1 + index))
  } catch {
    return String(index)
  }
}

export function NotificationsSection({ t }) {
  const api = getApi()
  const { locale } = useI18n()
  const status = useQuery({
    queryKey: [ID, 'notifications'],
    queryFn: () => api.notificationsStatus(),
    staleTime: 5_000,
  })
  const data = status.data
  const [timeDraft, setTimeDraft] = useState(data?.time ?? '09:00')
  const [testing, setTesting] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const queue = useRef(Promise.resolve())

  useEffect(() => {
    if (data?.time) setTimeDraft(data.time)
  }, [data?.time])

  const save = (patch) => {
    setError('')
    setNotice('')
    queryClient.setQueryData?.([ID, 'notifications'], (current) => ({
      ...(current ?? {}),
      ...patch,
    }))
    queue.current = queue.current
      .then(async () => {
        const updated = await api.saveNotifications(patch)
        queryClient.setQueryData?.([ID, 'notifications'], updated)
        await queryClient.invalidateQueries?.({ queryKey: [ID, 'config'] })
      })
      .catch(async (err) => {
        setError(errorText(t, err))
        await queryClient.invalidateQueries?.({ queryKey: [ID, 'notifications'] })
      })
    return queue.current
  }

  const commitTime = () => {
    const next = String(timeDraft || '').trim()
    if (!TIME_RE.test(next)) {
      setError(t('errors.validation_error', { field: 'time' }))
      setTimeDraft(data?.time ?? '09:00')
      return
    }
    if (next !== data?.time) void save({ time: next })
  }

  const sendTest = async () => {
    setError('')
    setNotice('')
    setTesting(true)
    try {
      await api.testNotifications(data?.target)
      const message = t('settings.notify_test_sent')
      setNotice(message)
      host.notify?.({ kind: 'info', message })
    } catch (err) {
      setError(errorText(t, err))
    } finally {
      setTesting(false)
    }
  }

  const targets = Array.isArray(data?.targets) ? data.targets : []
  const currentTarget = data?.target ?? 'telegram'
  const options = [['telegram', t('settings.notify_home')]]
  for (const target of targets) {
    if (target?.id && target.id !== 'telegram') {
      options.push([target.id, target.name || target.id])
    }
  }
  if (!options.some(([value]) => value === currentTarget)) {
    options.push([currentTarget, currentTarget])
  }
  const job = data?.job
  const active = Boolean(data?.enabled && job && job.enabled !== false)

  return jsxs('div', {
    className: 'hg-settings-section',
    children: [
      data?.available === false
        ? jsx('p', {
            role: 'status',
            className: 'hg-note',
            children: data?.error
              ? errorText(t, data.error)
              : t('errors.notifications_unavailable'),
          })
        : null,
      status.error
        ? jsx('p', { role: 'alert', className: 'hg-error', children: errorText(t, status.error) })
        : null,
      jsxs(ListRow, {
        title: t('settings.notifications'),
        action: jsx(Badge, {
          variant: active ? 'secondary' : 'outline',
          children: active ? t('settings.notify_active') : t('settings.notify_off'),
        }),
      }),
      jsx(ToggleRow, {
        label: t('settings.notify_enabled'),
        checked: Boolean(data?.enabled),
        onChange: (value) => void save({ enabled: Boolean(value) }),
      }),
      jsx(ListRow, {
        title: t('settings.notify_time'),
        action: jsx(Input, {
          type: 'time',
          className: 'hg-input--num',
          value: timeDraft,
          onChange: (event) => setTimeDraft(String(event.target.value || '')),
          onBlur: commitTime,
        }),
      }),
      jsx(ListRow, {
        title: t('settings.notify_schedule'),
        action: jsx(SegmentedControl, {
          onChange: (value) => void save({ schedule: value }),
          options: [
            { id: 'daily', label: t('settings.notify_daily') },
            { id: 'weekly', label: t('settings.notify_weekly') },
          ],
          value: data?.schedule || 'weekly',
        }),
      }),
      (data?.schedule || 'weekly') === 'weekly'
        ? jsx(ListRow, {
            title: t('settings.notify_weekday'),
            action: select(
              String(data?.weekday ?? 0),
              [0, 1, 2, 3, 4, 5, 6].map((index) => [String(index), weekdayName(locale, index)]),
              (value) => void save({ weekday: Number(value) }),
            ),
          })
        : null,
      jsx(ListRow, {
        title: t('settings.notify_target'),
        action: select(currentTarget, options, (value) => void save({ target: value })),
      }),
      jsx(ToggleRow, {
        label: t('settings.notify_suggestions'),
        checked: data?.includeSuggestions !== false,
        onChange: (value) => void save({ includeSuggestions: Boolean(value) }),
      }),
      jsx(ToggleRow, {
        label: t('settings.notify_stale'),
        checked: data?.includeStale !== false,
        onChange: (value) => void save({ includeStale: Boolean(value) }),
      }),
      jsxs('div', {
        className: 'hg-stack hg-stack--xs',
        children: [
          jsx('span', { className: 'hg-label', children: t('settings.notify_preview') }),
          jsx('div', {
            className: 'hg-digest hg-note',
            children: data?.preview || t('settings.notify_preview_empty'),
          }),
        ],
      }),
      jsx(ListRow, {
        title: t('settings.notify_test'),
        action: jsx(Button, {
          variant: 'secondary',
          size: 'xs',
          disabled: testing || data?.available === false,
          onClick: () => void sendTest(),
          children: t('settings.notify_test'),
        }),
      }),
      error ? jsx('p', { role: 'alert', className: 'hg-error', children: error }) : null,
      notice
        ? jsx('p', {
            role: 'status',
            'aria-live': 'polite',
            className: 'hg-note',
            children: notice,
          })
        : null,
    ].filter(Boolean),
  })
}
