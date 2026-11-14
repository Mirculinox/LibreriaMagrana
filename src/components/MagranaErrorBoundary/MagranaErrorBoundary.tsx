import React from 'react';

export interface MagranaErrorBoundaryProps {
  children: React.ReactNode;
  appName?: string;
  onErrorReport?: (error: Error, errorInfo: React.ErrorInfo) => void;
  onReset?: () => void;
}

interface MagranaErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class MagranaErrorBoundary extends React.Component<
  MagranaErrorBoundaryProps,
  MagranaErrorBoundaryState
> {
  constructor(props: MagranaErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): MagranaErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Error inesperado en la aplicación.',
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error(`[${this.props.appName || 'Magrana'}] ErrorBoundary:`, error, errorInfo);
    this.props.onErrorReport?.(error, errorInfo);
  }

  handleReload = () => {
    if (this.props.onReset) {
      this.setState({ hasError: false, errorMessage: '' });
      this.props.onReset();
    } else if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        role="alert"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          background: 'linear-gradient(135deg, #070b14 0%, #0f172a 100%)',
          color: '#f8fafc',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '460px',
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
            borderRadius: '24px',
            padding: '32px',
            textAlign: 'center',
            boxShadow: '0 24px 48px rgba(0,0,0,0.45)',
          }}
        >
          <div
            style={{
              width: '56px',
              height: '56px',
              margin: '0 auto 16px',
              borderRadius: '16px',
              backgroundColor: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
            }}
          >
            ⚠️
          </div>
          <h2 style={{ margin: '0 0 10px', fontSize: '1.25rem', fontWeight: 700 }}>
            Algo ha fallado en {this.props.appName || 'Magrana'}
          </h2>
          <p style={{ margin: '0 0 16px', fontSize: '0.9rem', color: '#94a3b8', lineHeight: 1.5 }}>
            No te preocupes, tus datos guardados están a salvo. Recarga la página para continuar.
          </p>
          {this.state.errorMessage && (
            <pre
              style={{
                margin: '0 0 20px',
                padding: '10px 12px',
                borderRadius: '10px',
                backgroundColor: 'rgba(2, 6, 23, 0.65)',
                color: '#fca5a5',
                fontSize: '0.75rem',
                textAlign: 'left',
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {this.state.errorMessage}
            </pre>
          )}
          <button
            type="button"
            onClick={this.handleReload}
            style={{
              minHeight: '44px',
              padding: '0 22px',
              borderRadius: '12px',
              border: 'none',
              backgroundColor: '#9F1239',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
            }}
          >
            Recargar la página
          </button>
        </div>
      </div>
    );
  }
}
