import { Skeleton, host } from '@hermes/plugin-sdk'
import { jsx } from 'react/jsx-runtime'
import { Note } from './MetaBlock.js'

export function ScreenshotsBlock({ error, loading, onOpenShot, screenshots, t }) {
  if (loading) return jsx(Skeleton, { style: { height: '160px' } })
  if (error) return jsx(Note, { text: t('errors.steam_unavailable') })
  if (!screenshots?.length) return null

  return jsx('div', {
    className: 'hg-shots',
    children: screenshots.slice(0, 6).map((shot, index) =>
      jsx(
        'button',
        {
          type: 'button',
          className: 'hg-shot-button',
          'aria-label': `${t('blocks.screenshots')} ${index + 1}`,
          onClick: () => (onOpenShot ? onOpenShot(index) : host.openExternal(shot.full)),
          children: jsx('img', {
            src: shot.thumbnail,
            alt: '',
            loading: 'lazy',
            className: 'hg-shot',
          }),
        },
        index,
      ),
    ),
  })
}
