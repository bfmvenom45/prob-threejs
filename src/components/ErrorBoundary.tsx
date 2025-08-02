import { Component } from 'react'
import type { ReactNode, ErrorInfo } from 'react'

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
}

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('3D Scene Error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="error-fallback">
            <h2>Ошибка 3D сцены</h2>
            <p>Произошла ошибка при рендеринге 3D сцены.</p>
            <details style={{ whiteSpace: 'pre-wrap' }}>
              <summary>Детали ошибки</summary>
              {this.state.error?.toString()}
            </details>
            <button 
              onClick={() => this.setState({ hasError: false })}
              className="retry-button"
            >
              Попробовать снова
            </button>
          </div>
        )
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
