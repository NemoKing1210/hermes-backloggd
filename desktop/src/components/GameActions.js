import { Button, ConfirmDialog, Input, queryClient, useQuery } from '@hermes/plugin-sdk'
import { useEffect, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { getApi } from '../api.js'
import { ID } from '../const.js'
import { errorText } from '../lib/onboarding.js'
import { WRITE_STATUSES, writeFields } from '../lib/writes.js'

const EMPTY_FORM = {
  status: '',
  rating: '',
  favorite: false,
  review: '',
  reviewSpoilers: false,
  startDate: '',
  finishDate: '',
  platform: '',
  hours: '',
  minutes: '',
}

function inferStatus(log) {
  if (!log) return ''
  if (log.status && WRITE_STATUSES.includes(log.status)) return log.status
  const flags = log.flags ?? {}
  if (flags.is_wishlist) return 'wishlist'
  if (flags.is_backlog) return 'backlog'
  if (flags.is_playing) return 'playing'
  if (flags.is_play) return 'played'
  return ''
}

export function GameActions({ game, t, onChanged }) {
  const api = getApi()
  const auth = useQuery({
    queryKey: [ID, 'auth'],
    queryFn: () => api.auth(),
    staleTime: 15_000,
  })
  const connected = Boolean(auth.data?.connected)
  const gameKey = game.id ?? game.slug
  const logQuery = useQuery({
    queryKey: [ID, 'game-log', gameKey],
    queryFn: () => api.gameLog(gameKey),
    enabled: connected,
    staleTime: 5_000,
  })
  const [form, setForm] = useState(EMPTY_FORM)
  const [busy, setBusy] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [confirmRemove, setConfirmRemove] = useState(false)

  useEffect(() => {
    setForm(EMPTY_FORM)
    setDirty(false)
  }, [gameKey])

  useEffect(() => {
    const log = logQuery.data?.log
    if (!log || dirty) return
    const pt = log.playthrough ?? {}
    setForm({
      status: inferStatus(log),
      rating: pt.rating == null ? '' : String(pt.rating),
      favorite: Boolean(log.game_liked),
      review: pt.review ?? '',
      reviewSpoilers: Boolean(pt.review_spoilers),
      startDate: pt.start_date ?? '',
      finishDate: pt.finish_date ?? '',
      platform: pt.platform == null ? '' : String(pt.platform),
      hours: pt.hours_played == null ? '' : String(pt.hours_played),
      minutes: pt.mins_played == null ? '' : String(pt.mins_played),
    })
  }, [gameKey, logQuery.data, dirty])

  if (!connected) return null
  const ready = Boolean(logQuery.data?.log)

  const update = (patch) => {
    setSaved(false)
    setDirty(true)
    setForm((current) => ({ ...current, ...patch }))
  }

  const submit = async (operation, fields, { resetOnFailure = false } = {}) => {
    if (!ready) return
    const preserveDirty = dirty
    setBusy(true)
    setError('')
    setSaved(false)
    try {
      await api.write({ operation, game: game.slug, fields })
      setSaved(true)
      if (operation === 'fields' || !preserveDirty) setDirty(false)
      await Promise.all([
        queryClient.invalidateQueries?.({ queryKey: [ID, 'games'] }),
        queryClient.invalidateQueries?.({ queryKey: [ID, 'overview'] }),
        queryClient.invalidateQueries?.({ queryKey: [ID, 'stats'] }),
        queryClient.invalidateQueries?.({ queryKey: [ID, 'game'] }),
      ])
      await logQuery.refetch?.()
      onChanged?.()
    } catch (err) {
      setError(errorText(t, err))
      if (resetOnFailure && !preserveDirty) setDirty(false)
      await logQuery.refetch?.()
    } finally {
      setBusy(false)
    }
  }

  const changeStatus = (value) => {
    update({ status: value })
    if (value) void submit('status', { status: value }, { resetOnFailure: true })
  }

  const changeFavorite = (checked) => {
    update({ favorite: checked })
    void submit('favorite', { favorite: checked }, { resetOnFailure: true })
  }

  return jsxs('section', {
    className: 'hg-game-actions hg-panel hg-stack hg-stack--sm',
    children: [
      jsx('h3', { className: 'hg-label', children: t('game.actions_title') }),
      logQuery.isPending ? jsx('p', { className: 'hg-note', children: t('app.loading') }) : null,
      logQuery.error
        ? jsx('p', { className: 'hg-error', children: errorText(t, logQuery.error) })
        : null,
      error ? jsx('p', { className: 'hg-error', role: 'alert', children: error }) : null,
      saved ? jsx('p', { className: 'hg-note', children: t('writes.saved') }) : null,
      jsxs('div', {
        className: 'hg-game-actions__row hg-row hg-row--wrap',
        children: [
          jsxs('label', {
            className: 'hg-field',
            children: [
              jsx('span', { className: 'hg-label', children: t('writes.label_status') }),
              jsx('select', {
                className: 'hg-select',
                value: form.status,
                disabled: busy || !ready,
                'aria-label': t('writes.label_status'),
                onChange: (event) => changeStatus(event.target.value),
                children: [
                  jsx('option', { value: '', children: '—' }),
                  ...WRITE_STATUSES.map((status) =>
                    jsx('option', { value: status, children: t(`status.${status}`) }, status),
                  ),
                ],
              }),
            ],
          }),
          jsxs('label', {
            className: 'hg-field',
            children: [
              jsx('span', { className: 'hg-label', children: t('writes.label_rating') }),
              jsxs('div', {
                className: 'hg-row hg-row--wrap',
                children: [
                  jsx(Input, {
                    type: 'number',
                    min: 1,
                    max: 10,
                    value: form.rating,
                    disabled: busy || !ready,
                    className: 'hg-input--num',
                    'aria-label': t('writes.label_rating'),
                    onChange: (event) => update({ rating: event.target.value }),
                  }),
                  jsx(Button, {
                    type: 'button',
                    variant: 'secondary',
                    size: 'xs',
                    disabled: busy || !ready,
                    onClick: () => submit('rate', writeFields('rate', form)),
                    children: t('writes.save'),
                  }),
                ],
              }),
            ],
          }),
          jsxs('label', {
            className: 'hg-check-row',
            children: [
              jsx('input', {
                type: 'checkbox',
                checked: form.favorite,
                disabled: busy || !ready,
                onChange: (event) => changeFavorite(event.target.checked),
              }),
              jsx('span', { children: t('writes.label_favorite') }),
            ],
          }),
        ],
      }),
      jsxs('div', {
        className: 'hg-game-actions__form hg-stack hg-stack--sm',
        children: [
          jsxs('label', {
            className: 'hg-field',
            children: [
              jsx('span', { className: 'hg-label', children: t('writes.label_review') }),
              jsx('textarea', {
                className: 'hg-textarea',
                rows: 3,
                value: form.review,
                disabled: busy || !ready,
                onChange: (event) => update({ review: event.target.value }),
              }),
            ],
          }),
          jsxs('label', {
            className: 'hg-check-row',
            children: [
              jsx('input', {
                type: 'checkbox',
                checked: form.reviewSpoilers,
                disabled: busy || !ready,
                onChange: (event) => update({ reviewSpoilers: event.target.checked }),
              }),
              jsx('span', { children: t('writes.label_spoilers') }),
            ],
          }),
          jsxs('div', {
            className: 'hg-row hg-row--wrap',
            children: [
              jsxs('label', {
                className: 'hg-field',
                children: [
                  jsx('span', { className: 'hg-label', children: t('writes.label_start_date') }),
                  jsx(Input, {
                    type: 'date',
                    disabled: busy || !ready,
                    value: form.startDate,
                    onChange: (event) => update({ startDate: event.target.value }),
                  }),
                ],
              }),
              jsxs('label', {
                className: 'hg-field',
                children: [
                  jsx('span', { className: 'hg-label', children: t('writes.label_finish_date') }),
                  jsx(Input, {
                    type: 'date',
                    disabled: busy || !ready,
                    value: form.finishDate,
                    onChange: (event) => update({ finishDate: event.target.value }),
                  }),
                ],
              }),
              jsxs('label', {
                className: 'hg-field',
                children: [
                  jsx('span', { className: 'hg-label', children: t('writes.label_platform') }),
                  jsx(Input, {
                    type: 'number',
                    disabled: busy || !ready,
                    value: form.platform,
                    className: 'hg-input--num',
                    onChange: (event) => update({ platform: event.target.value }),
                  }),
                ],
              }),
              jsxs('label', {
                className: 'hg-field',
                children: [
                  jsx('span', { className: 'hg-label', children: t('writes.label_hours') }),
                  jsx(Input, {
                    type: 'number',
                    disabled: busy || !ready,
                    value: form.hours,
                    className: 'hg-input--num',
                    onChange: (event) => update({ hours: event.target.value }),
                  }),
                ],
              }),
              jsxs('label', {
                className: 'hg-field',
                children: [
                  jsx('span', { className: 'hg-label', children: t('writes.label_minutes') }),
                  jsx(Input, {
                    type: 'number',
                    disabled: busy || !ready,
                    value: form.minutes,
                    className: 'hg-input--num',
                    onChange: (event) => update({ minutes: event.target.value }),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      jsxs('div', {
        className: 'hg-row hg-row--wrap',
        children: [
          jsx(Button, {
            type: 'button',
            variant: 'secondary',
            size: 'xs',
            disabled: busy || !ready,
            onClick: () => submit('fields', writeFields('fields', form)),
            children: t('writes.save'),
          }),
          jsx(Button, {
            type: 'button',
            variant: 'ghost',
            size: 'xs',
            disabled: busy || !ready,
            onClick: () => setConfirmRemove(true),
            children: t('game.actions_remove'),
          }),
        ],
      }),
      jsx(ConfirmDialog, {
        open: confirmRemove,
        onClose: () => setConfirmRemove(false),
        onConfirm: async () => {
          await submit('remove', {})
          setConfirmRemove(false)
        },
        title: t('game.actions_remove'),
        description: t('game.actions_remove_body'),
        confirmLabel: t('game.actions_remove'),
        busyLabel: t('settings.saving'),
        destructive: true,
      }),
    ],
  })
}
