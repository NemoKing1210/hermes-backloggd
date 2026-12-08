import { Button, Codicon, EmptyState } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'

export function EmptyLibrary({ onClear, t, variant }) {
  const noMatch = variant === 'no-match'
  return jsxs('div', {
    style: { display: 'grid', gap: '10px', placeItems: 'center', padding: '48px 0' },
    children: [
      jsx(EmptyState, {
        title: noMatch ? t('library.no_match_title') : t('library.empty_title'),
        description: noMatch ? t('library.no_match_body') : t('library.empty_body'),
        icon: jsx(Codicon, { name: noMatch ? 'search' : 'library' }),
      }),
      noMatch
        ? jsx(Button, {
            variant: 'secondary',
            onClick: onClear,
            children: t('library.clear_filters'),
          })
        : null,
    ],
  })
}
