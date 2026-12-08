import { Button, Codicon } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { format } from '../i18n.js'

const HOUR = 3_600_000

export function ageText(iso, now = Date.now()) {
  if (!iso) return ''
  const then = Date.parse(iso)
  if (Number.isNaN(then)) return ''
  const hours = Math.max(0, Math.round((now - then) / HOUR))
  if (hours < 1) return 'less than an hour ago'
  if (hours < 24) return `${hours} h ago`
  return `${Math.round(hours / 24)} d ago`
}

export function SyncBanner({ phase, running, stale, syncedAt, onCancel, onRefresh, t }) {
  if (running) {
    const label = phase ? format(t('library.sync_progress'), { phase }) : t('library.sync_running')
    return jsxs('div', {
      role: 'status',
      'aria-live': 'polite',
      style: bannerStyle('var(--ui-bg-tertiary)'),
      children: [
        jsx(Codicon, { name: 'sync~spin' }),
        jsx('span', { children: label }),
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
  const age = ageText(syncedAt)
  const label = age ? format(t('library.stale'), { when: age }) : t('library.stale_unknown')

  return jsxs('div', {
    role: 'status',
    style: bannerStyle('var(--ui-row-active-background)'),
    children: [
      jsx(Codicon, { name: 'clock' }),
      jsx('span', { children: label }),
      jsx(Button, {
        variant: 'ghost',
        size: 'xs',
        onClick: onRefresh,
        children: t('library.refresh'),
      }),
    ],
  })
}

function bannerStyle(background) {
  return {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 10px',
    borderRadius: '4px',
    background,
    color: 'var(--ui-text-primary)',
    fontSize: '12px',
  }
}
