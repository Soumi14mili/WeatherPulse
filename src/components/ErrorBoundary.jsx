import { Component } from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'
import { href } from '../router'

/**
 * Catches unexpected runtime render errors inside route pages and presents
 * an editorial dark-glass recovery panel matching WeatherPulse tokens.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto flex min-h-[70vh] max-w-xl items-center justify-center px-6 pt-32">
          <div className="glass w-full rounded-3xl p-8 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-coral/10 text-coral">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-4xl">Something drifted off-course.</h2>
            <p className="mt-2 text-sm text-mist">
              An unexpected error interrupted this view. Reset the panel or return to the overview.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false })}
                className="inline-flex items-center gap-2 rounded-full bg-pulse px-5 py-2.5 text-sm font-semibold text-ink"
              >
                <RotateCcw className="h-4 w-4" /> Try again
              </button>
              <a
                href={href('home')}
                onClick={() => this.setState({ hasError: false })}
                className="glass rounded-full px-5 py-2.5 text-sm font-medium hover:bg-white/10"
              >
                Overview
              </a>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
