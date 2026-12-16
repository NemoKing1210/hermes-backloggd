import { Button, Input, queryClient } from '@hermes/plugin-sdk'
import { useEffect, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { getApi } from '../../api.js'
import { ID } from '../../const.js'
import { errorText } from '../../lib/onboarding.js'

/** Local, sync-proof notes, tags, queue flag and completion date for a game. */
export function PersonalBlock({ game, t }) {
  const api = getApi()
  const personal = game?.personal ?? {}
  const [note, setNote] = useState(personal.note ?? '')
  const [tags, setTags] = useState((personal.tags ?? []).join(', '))
  const [queue, setQueue] = useState(Boolean(personal.queue))
  const [completedAt, setCompletedAt] = useState(personal.completed_at ?? '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const next = game?.personal ?? {}
    setNote(next.note ?? '')
    setTags((next.tags ?? []).join(', '))
    setQueue(Boolean(next.queue))
    setCompletedAt(next.completed_at ?? '')
    setSaved(false)
  }, [game?.slug, personal.updated_at])

  const refresh = async () => {
    await queryClient.invalidateQueries?.({ queryKey: [ID] })
  }

  const save = async () => {
    setBusy(true)
    setError('')
    try {
      const list = tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean)
      await api.saveOverlay(game.slug, {
        note,
        tags: list,
        queue,
        completed_at: completedAt || null,
      })
      setSaved(true)
      await refresh()
    } catch (err) {
      setError(errorText(t, err))
    } finally {
      setBusy(false)
    }
  }

  const clear = async () => {
    setBusy(true)
    setError('')
    try {
      await api.deleteOverlay(game.slug)
      await refresh()
    } catch (err) {
      setError(errorText(t, err))
    } finally {
      setBusy(false)
    }
  }

  return jsxs('div', {
    className: 'hg-stack hg-stack--sm',
    children: [
      jsxs('label', {
        className: 'hg-field',
        children: [
          jsx('span', { className: 'hg-label', children: t('personal.note') }),
          jsx('textarea', {
            className: 'hg-textarea',
            rows: 4,
            value: note,
            placeholder: t('personal.note_placeholder'),
            onChange: (event) => {
              setSaved(false)
              setNote(event.target.value)
            },
          }),
        ],
      }),
      jsxs('label', {
        className: 'hg-field',
        children: [
          jsx('span', { className: 'hg-label', children: t('personal.tags') }),
          jsx(Input, {
            value: tags,
            placeholder: t('personal.tags_placeholder'),
            onChange: (event) => {
              setSaved(false)
              setTags(event.target.value)
            },
          }),
        ],
      }),
      jsxs('div', {
        className: 'hg-row hg-row--wrap',
        children: [
          jsxs('label', {
            className: 'hg-check-row',
            children: [
              jsx('input', {
                type: 'checkbox',
                checked: queue,
                onChange: (event) => {
                  setSaved(false)
                  setQueue(event.target.checked)
                },
              }),
              jsx('span', { children: t('personal.queue') }),
            ],
          }),
          jsxs('label', {
            className: 'hg-check-row',
            children: [
              jsx('span', { children: t('personal.completed') }),
              jsx(Input, {
                type: 'date',
                value: completedAt,
                onChange: (event) => {
                  setSaved(false)
                  setCompletedAt(event.target.value)
                },
              }),
            ],
          }),
        ],
      }),
      jsxs('div', {
        className: 'hg-row',
        children: [
          jsx(Button, {
            size: 'xs',
            onClick: () => void save(),
            disabled: busy,
            children: t('personal.save'),
          }),
          jsx(Button, {
            variant: 'ghost',
            size: 'xs',
            onClick: () => void clear(),
            disabled: busy,
            children: t('personal.delete'),
          }),
          saved
            ? jsx('span', {
                role: 'status',
                'aria-live': 'polite',
                className: 'hg-note',
                children: t('settings.saved'),
              })
            : null,
        ],
      }),
      error ? jsx('p', { role: 'alert', className: 'hg-error', children: error }) : null,
    ],
  })
}
