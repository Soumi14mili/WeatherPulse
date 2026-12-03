import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { C, glassCard, fonts } from '../../styles/tokens';

/**
 * Top-level React error boundary providing dark-glass recovery UI.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected render error' };
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
    if (typeof window !== 'undefined') {
      window.location.assign('/');
    }
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        style={{
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem 1.5rem',
          background: C.bg,
          color: C.frost,
        }}
      >
        <div style={{ ...glassCard, maxWidth: 460, width: '100%', padding: '2rem', textAlign: 'center' }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 9999,
              margin: '0 auto 1rem',
              background: 'rgb(251 113 133 / 0.12)',
              border: '1px solid rgb(251 113 133 / 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AlertTriangle size={22} style={{ color: C.coral }} />
          </div>
          <h2 style={{ ...fonts.serif, fontSize: '1.85rem', fontWeight: 400, margin: '0 0 0.5rem' }}>
            Something went wrong
          </h2>
          <p style={{ ...fonts.sans, fontSize: '0.875rem', color: C.mist, margin: '0 0 1.5rem', lineHeight: 1.6 }}>
            {this.state.message}
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="btn-primary"
          >
            <RotateCcw size={14} />
            <span>Reload dashboard</span>
          </button>
        </div>
      </div>
    );
  }
}
