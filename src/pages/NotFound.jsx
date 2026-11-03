import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { RedStripe } from '../components/LaceDivider';
import { usePageMeta } from '../lib/meta';
import './NotFound.css';

export default function NotFound() {
  usePageMeta('Página no encontrada');

  return (
    <>
      <Navbar />
      <main id="contenido" tabIndex={-1} className="not-found">
        <div className="not-found__inner">
          <span className="not-found__ornament" aria-hidden="true">&#10022;</span>
          <p className="not-found__code">Error 404</p>
          <h1 className="not-found__title">Esta página se perdió en la penumbra</h1>
          <div className="not-found__divider" aria-hidden="true" />
          <p className="not-found__text">
            La dirección que buscas no existe o cambió de lugar.
            Vuelve al inicio o visita las colecciones.
          </p>
          <div className="not-found__actions">
            <Link to="/" className="not-found__button not-found__button--primary">
              Volver al inicio
            </Link>
            <Link to="/#colecciones" className="not-found__button">
              Ver colecciones
            </Link>
          </div>
        </div>
      </main>
      <RedStripe />
      <Footer />
    </>
  );
}
