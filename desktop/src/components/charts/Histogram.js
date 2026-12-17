import { jsx } from 'react/jsx-runtime'
import { ColumnChart } from './ColumnChart.js'

export function Histogram({ items, label }) {
  return jsx(ColumnChart, {
    label,
    items: (items ?? []).map((item) => ({
      key: String(item.rating),
      label: item.rating === 'unrated' ? '—' : String(item.rating),
      value: item.count,
    })),
  })
}
