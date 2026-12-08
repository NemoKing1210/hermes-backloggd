import { Button, ErrorState } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { errorText } from '../lib/onboarding.js'

export function ErrorView({ error, onRetry, t, titleKey = 'library.error_title' }) {
  return jsxs('div', {
    style: { display: 'grid', gap: '12px', placeItems: 'start', padding: '32px 0' },
    children: [
      jsx(ErrorState, {
        title: t(titleKey),
        description: errorText(t, error),
      }),
      onRetry ? jsx(Button, { onClick: onRetry, children: t('app.retry') }) : null,
    ],
  })
}
