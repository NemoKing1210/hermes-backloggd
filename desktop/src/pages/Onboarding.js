import { Badge, Button, Codicon, Input, Loader } from '@hermes/plugin-sdk'
import { useCallback, useEffect, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'
import { format } from '../i18n.js'
import { getApi } from '../api.js'
import { errorText, validateAccountInput } from '../lib/onboarding.js'

export function Onboarding({ ctx, dir, onDone, step: initialStep, t, username }) {
  const api = getApi()
  const [step, setStep] = useState(initialStep ?? 'connect')
  const [value, setValue] = useState('')
  const [profile, setProfile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [syncing, setSyncing] = useState(false)
  const [progress, setProgress] = useState(null)

  const valid = validateAccountInput(value)

  const connect = useCallback(async () => {
    if (!valid || busy) return
    setBusy(true)
    setError(null)
    try {
      const result = await api.previewAccount(value.trim())
      setProfile(result)
      setStep('sync')
    } catch (exc) {
      setError(errorText(t, exc))
    } finally {
      setBusy(false)
    }
  }, [api, busy, t, valid, value])

  const startSync = useCallback(async () => {
    const name = profile?.username || username
    setBusy(true)
    setError(null)
    try {
      if (profile) await api.setAccount(name)
      await api.sync()
      setSyncing(true)
      setBusy(false)
    } catch (exc) {
      setError(errorText(t, exc))
      setBusy(false)
    }
  }, [api, profile, t, username])

  useEffect(() => {
    if (!syncing || !ctx?.setInterval) return undefined
    let alive = true
    const tick = async () => {
      try {
        const status = await api.syncStatus()
        if (!alive) return
        setProgress(status)
        if (!status.running) {
          if (status.error) {
            setError(errorText(t, status.error))
            setSyncing(false)
            setBusy(false)
          } else {
            onDone?.()
          }
        }
      } catch (exc) {
        if (alive) setError(errorText(t, exc))
      }
    }
    const stop = ctx.setInterval(tick, 1500)
    tick()
    return () => {
      alive = false
      stop?.()
    }
  }, [api, ctx, onDone, syncing, t])

  if (step === 'sync') {
    const name = profile?.username || username
    const total = profile?.counts?.total
    return jsx('div', {
      className: 'hg-onboard',
      dir,
      children: jsxs('div', {
        className: 'hg-onboard__card',
        children: [
          icon(),
          jsx('h2', { className: 'hg-onboard__title', children: t('onboarding.sync_title') }),
          jsx('p', { className: 'hg-onboard__body', children: t('onboarding.sync_body') }),
          jsxs('div', {
            className: 'hg-onboard__account',
            children: [
              profile?.avatar
                ? jsx('img', { src: profile.avatar, alt: '', className: 'hg-onboard__avatar' })
                : null,
              jsxs('div', {
                className: 'hg-grow',
                children: [
                  jsx('div', { children: profile?.display_name || name }),
                  jsx('div', { className: 'hg-note', children: `@${name}` }),
                ],
              }),
              total ? jsx(Badge, { variant: 'secondary', children: String(total) }) : null,
            ],
          }),
          error ? jsx('p', { role: 'alert', className: 'hg-error', children: error }) : null,
          syncing
            ? jsxs('div', {
                role: 'status',
                'aria-live': 'polite',
                className: 'hg-onboard__progress',
                children: [
                  jsx(Loader, { className: 'hg-onboard__spinner', 'aria-hidden': 'true' }),
                  jsxs('div', {
                    children: [
                      jsx('div', {
                        children: progress?.phase
                          ? format(t('library.sync_progress'), { phase: progress.phase })
                          : t('library.sync_running'),
                      }),
                      progress?.games
                        ? jsx('div', {
                            children: format(t('onboarding.sync_games'), {
                              count: progress.games,
                            }),
                          })
                        : null,
                    ],
                  }),
                ],
              })
            : null,
          jsxs('div', {
            className: 'hg-row hg-row--wrap',
            children: [
              jsx(Button, {
                onClick: startSync,
                disabled: busy || syncing,
                children: syncing ? t('library.sync_running') : t('onboarding.start_sync'),
              }),
              syncing
                ? jsx(Button, {
                    variant: 'ghost',
                    onClick: () => api.cancelSync().catch(() => {}),
                    disabled: busy,
                    children: t('library.cancel_sync'),
                  })
                : null,
              step === 'sync' && profile
                ? jsx(Button, {
                    variant: 'ghost',
                    onClick: () => {
                      setProfile(null)
                      setStep('connect')
                    },
                    disabled: syncing,
                    children: t('onboarding.back'),
                  })
                : null,
            ],
          }),
        ],
      }),
    })
  }

  return jsx('div', {
    className: 'hg-onboard',
    dir,
    children: jsxs('div', {
      className: 'hg-onboard__card',
      children: [
        icon(),
        jsx('h2', { className: 'hg-onboard__title', children: t('onboarding.title') }),
        jsx('p', { className: 'hg-onboard__body', children: t('onboarding.body') }),
        jsxs('form', {
          className: 'hg-onboard__form',
          onSubmit: (event) => {
            event.preventDefault()
            connect()
          },
          children: [
            jsx(Input, {
              value,
              placeholder: t('onboarding.placeholder'),
              'aria-label': t('onboarding.placeholder'),
              onChange: (event) => setValue(event.target.value),
              autoFocus: true,
            }),
            jsx(Button, {
              type: 'submit',
              disabled: !valid || busy,
              children: t('onboarding.connect'),
            }),
          ],
        }),
        error ? jsx('p', { role: 'alert', className: 'hg-error', children: error }) : null,
        jsx('p', { className: 'hg-onboard__body', children: t('onboarding.hint') }),
      ],
    }),
  })

  function icon() {
    return jsx('div', {
      className: 'hg-onboard__icon',
      children: jsx(Codicon, { name: 'game' }),
    })
  }
}
