import { Button, ErrorState } from '@hermes/plugin-sdk'
import { Component } from 'react'
import { jsx } from 'react/jsx-runtime'

/** Keeps one failing subtree from blanking the whole plugin pane. */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
    this.reset = this.reset.bind(this)
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  reset() {
    this.setState({ error: null })
  }

  render() {
    if (!this.state.error) return this.props.children
    const t = this.props.t
    return jsx(ErrorState, {
      title: t('app.error_title'),
      description: t('errors.unknown'),
      children: jsx(Button, {
        variant: 'secondary',
        size: 'sm',
        onClick: this.reset,
        children: t('app.retry'),
      }),
    })
  }
}
