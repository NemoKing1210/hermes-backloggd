import { Button, ListRow, host, useQuery } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { ID } from '../../const.js'

const REPO = 'https://github.com/NemoKing1210/hermes-backloggd'

export function AboutSection({ api, t }) {
  const diagnostics = useQuery({
    queryKey: [ID, 'diagnostics'],
    queryFn: () => api.diagnostics(),
    staleTime: 30_000,
  })
  const data = diagnostics.data

  return jsxs('div', {
    style: { display: 'grid', gap: '2px' },
    children: [
      jsx(ListRow, {
        title: t('settings.version', { version: data?.version ?? '—' }),
        description: t('settings.license'),
        action: jsx(Button, {
          variant: 'secondary',
          size: 'xs',
          onClick: () => host.openExternal(REPO),
          children: t('settings.repo'),
        }),
      }),
      jsx(ListRow, {
        title: t('settings.data_path', { path: data?.data_dir ?? '—' }),
      }),
      jsx(ListRow, {
        title: t('settings.diagnostics'),
        below: jsx('pre', {
          style: {
            margin: 0,
            padding: '8px',
            borderRadius: '6px',
            background: 'var(--ui-bg-tertiary)',
            fontSize: '10px',
            overflow: 'auto',
            maxHeight: '220px',
          },
          children: JSON.stringify(data ?? {}, null, 2),
        }),
      }),
    ],
  })
}
