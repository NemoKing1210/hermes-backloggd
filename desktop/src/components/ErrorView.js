import { Button, ErrorState } from '@hermes/plugin-sdk'
import { jsx } from 'react/jsx-runtime'
import { errorText } from '../lib/onboarding.js'

export function ErrorView({ error, onRetry, t, titleKey = 'library.error_title' }) {
  return jsx('div', {
    className: 'hg-empty',
    children: jsx(ErrorState, {
      title: t(titleKey),
      description: errorText(t, error),
      children: onRetry ? jsx(Button, { onClick: onRetry, children: t('app.retry') }) : null,
    }),
  })
}
