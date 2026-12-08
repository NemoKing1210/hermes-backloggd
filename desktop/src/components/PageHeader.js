import * as sdk from '@hermes/plugin-sdk'
import { jsx } from 'react/jsx-runtime'

/**
 * Page-owned controls for the workspace page header. When the app hosts the
 * page in the workspace pane, the cluster is projected into the pane's header
 * band (the row the tab strip stands down for); anywhere else — a split route
 * tile, or a Hermes build without the projection export — it renders inline at
 * the top of the page instead.
 */
export function PageHeader({ children, id = 'hermes-backloggd:page-header' }) {
  const Host = sdk.WorkspacePageHeaderControl
  if (!Host) {
    return jsx('div', { className: 'hg-page-header hg-page-header--inline', children })
  }
  return jsx(Host, { id, children: jsx('div', { className: 'hg-page-header', children }) })
}
