import { Button, Codicon, ListRow } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'

export function OrderList({ items, onMove, onToggle, t }) {
  const last = items.length - 1

  return jsxs('div', {
    className: 'hg-stack hg-stack--xs',
    children: items.map((item, index) => {
      const pinned = index === 0
      const action = pinned
        ? null
        : jsxs('div', {
            className: 'hg-row',
            children: [
              jsx(Button, {
                type: 'button',
                variant: 'ghost',
                size: 'icon-xs',
                'aria-label': t(item.visible ? 'settings.hide_section' : 'settings.show_section'),
                title: t(item.visible ? 'settings.hide_section' : 'settings.show_section'),
                onClick: () => onToggle(item.id),
                children: jsx(Codicon, { name: item.visible ? 'eye' : 'eye-closed' }),
              }),
              jsx(Button, {
                type: 'button',
                variant: 'ghost',
                size: 'icon-xs',
                'aria-label': t('settings.move_up'),
                title: t('settings.move_up'),
                disabled: index === 1,
                onClick: () => onMove(item.id, -1),
                children: jsx(Codicon, { name: 'arrow-up' }),
              }),
              jsx(Button, {
                type: 'button',
                variant: 'ghost',
                size: 'icon-xs',
                'aria-label': t('settings.move_down'),
                title: t('settings.move_down'),
                disabled: index === last,
                onClick: () => onMove(item.id, 1),
                children: jsx(Codicon, { name: 'arrow-down' }),
              }),
            ],
          })

      return jsx(ListRow, { title: item.label, action }, item.id)
    }),
  })
}
