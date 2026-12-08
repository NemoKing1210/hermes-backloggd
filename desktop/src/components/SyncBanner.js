import { Button, Loader } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { format } from '../i18n.js'
import { ageText } from '../lib/time.js'

export { ageText }

export function SyncBanner({
  locale = 'en',
  phase,
  running,
  stale,
  syncedAt,
  onCancel,
  onRefresh,
  t,
}) {
  if (running) {
    const label = phase ? format(t('library.sync_progress'), { phase }) : t('library.sync_running')
    return jsxs('div', {
      role: 'status',
      'aria-live': 'polite',
      className: 'hg-banner',
      children: [
        jsx(Loader, { className: 'hg-banner__loader', label }),
        jsx('span', { className: 'hg-banner__text', children: label }),
        jsx('span', { className: 'hg-progress', 'aria-hidden': 'true' }),
        jsx(Button, {
          variant: 'ghost',
          size: 'xs',
          onClick: onRefresh,
          children: t('library.refresh'),
        }),
        onCancel
          ? jsx(Button, {
              variant: 'ghost',
              size: 'xs',
              onClick: onCancel,
              children: t('library.cancel_sync'),
            })
          : null,
      ],
    })
  }

  if (!stale) return null
  const age = ageText(syncedAt, Date.now(), locale)
  const label = age ? format(t('library.stale'), { when: age }) : t('library.stale_unknown')

  return jsxs('div', {
    role: 'status',
    className: 'hg-banner hg-banner--stale',
    children: [
      jsx('span', { className: 'hg-banner__dot', 'aria-hidden': 'true' }),
      jsx('span', { className: 'hg-banner__text', children: label }),
      jsx(Button, {
        variant: 'ghost',
        size: 'xs',
        onClick: onRefresh,
        children: t('library.refresh'),
      }),
    ],
  })
}
