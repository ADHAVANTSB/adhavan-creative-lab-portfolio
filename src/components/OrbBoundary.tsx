import { Component, type ReactNode } from 'react'

interface OrbBoundaryProps {
  children: ReactNode
  fallback: ReactNode
}

interface OrbBoundaryState {
  failed: boolean
}

export default class OrbBoundary extends Component<
  OrbBoundaryProps,
  OrbBoundaryState
> {
  state: OrbBoundaryState = { failed: false }

  static getDerivedStateFromError(): OrbBoundaryState {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
