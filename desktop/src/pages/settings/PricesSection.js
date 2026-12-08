import { ListRow, ToggleRow } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'
import { CURRENCIES, STORE_REGIONS } from '../../lib/settings.js'
import { select } from './AppearanceSection.js'

const LANGUAGES = ['en', 'ru', 'es', 'pt', 'de', 'fr', 'it', 'uk', 'tr', 'zh', 'ja', 'ko', 'ar']

export function PricesSection({ config, save, t }) {
  const prices = config?.prices ?? {}
  const patch = (values) => save({ prices: { ...prices, ...values } })

  return jsxs('div', {
    style: { display: 'grid', gap: '2px' },
    children: [
      jsx(ToggleRow, {
        label: t('settings.show_native'),
        checked: prices.showNative !== false,
        onChange: (checked) => patch({ showNative: checked }),
      }),
      jsx(ListRow, {
        title: t('settings.store_region'),
        action: select(
          prices.storeRegion ?? 'auto',
          STORE_REGIONS.map((id) => [
            id,
            id === 'auto' ? t('settings.language_auto') : id.toUpperCase(),
          ]),
          (value) => patch({ storeRegion: value }),
        ),
      }),
      jsx(ListRow, {
        title: t('settings.store_language'),
        action: select(
          prices.storeLanguage ?? 'auto',
          [['auto', t('settings.language_auto')], ...LANGUAGES.map((id) => [id, id])],
          (value) => patch({ storeLanguage: value }),
        ),
      }),
      jsx(ToggleRow, {
        label: t('settings.convert'),
        checked: Boolean(prices.convert),
        onChange: (checked) => patch({ convert: checked }),
      }),
      jsx(ListRow, {
        title: t('settings.currency'),
        action: select(
          prices.currency ?? 'USD',
          CURRENCIES.map((id) => [id, id]),
          (value) => patch({ currency: value }),
        ),
      }),
    ],
  })
}
