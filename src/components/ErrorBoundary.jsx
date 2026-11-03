import { Component } from 'react';
import './ErrorBoundary.css';

/**
 * Sin esto, cualquier error de render (o de carga de un chunk) dejaba la
 * página en blanco, sin navbar ni explicación.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('[Perle Noire] Error de render:', error, info?.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <main className="error-boundary">
        <span className="error-boundary__ornament" aria-hidden="true">
          &#10022;
        </span>
        <h1 className="error-boundary__title">Algo se rompió en la penumbra</h1>
        <div className="error-boundary__divider" aria-hidden="true" />
        <p className="error-boundary__text">
          Ocurrió un error inesperado al mostrar esta página. Recargala para volver a
          intentarlo.
        </p>
        <button
          type="button"
          className="error-boundary__button"
          onClick={() => window.location.reload()}
        >
          Recargar la página
        </button>
      </main>
    );
  }
}
