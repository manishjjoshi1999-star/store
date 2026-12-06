import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    let message = error.message || 'Something went wrong while rendering the page.';
    try {
      const parsed = JSON.parse(message);
      if (parsed && parsed.error) {
        message = `Database sync issue (${parsed.operationType || 'read'}): ${parsed.error}`;
      }
    } catch {
      // keep raw message
    }
    return { hasError: true, message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="page-wrap" style={{ paddingTop: 48 }}>
          <div className="empty-state" style={{ maxWidth: 560, margin: '0 auto' }}>
            <div style={{ fontSize: 42, marginBottom: 10 }}>⚠️</div>
            <h2 style={{ margin: '0 0 8px' }}>We hit an unexpected issue</h2>
            <p style={{ color: '#555', marginBottom: 18 }}>{this.state.message}</p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button
                className="btn-primary"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                  window.location.hash = '#/';
                }}
              >
                Return Home
              </button>
              <button className="btn-outline" onClick={() => window.location.reload()}>
                Reload Store
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
