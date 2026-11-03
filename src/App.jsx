import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState, lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import NotFound from './pages/NotFound';
import Entrance from './components/Entrance';
import CustomCursor from './components/CustomCursor';
import ErrorBoundary from './components/ErrorBoundary';
import { EntranceShowcasedContext, EntranceVisibleContext } from './lib/entrance';
import { ENTRANCE_DURATION_MS, ENTRANCE_STORAGE_KEY } from './lib/constants';

const CollectionDetail = lazy(() => import('./pages/CollectionDetail'));

/**
 * La entrada se ve una vez por sesión y nunca si el usuario pidió menos
 * movimiento. Es una lectura pura: la marca de sesión se escribe en un efecto,
 * no acá (StrictMode invoca el inicializador dos veces en desarrollo).
 */
function shouldShowEntrance() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem(ENTRANCE_STORAGE_KEY);
  } catch {
    return true;
  }
}

/**
 * Scroll handling on navigation: jump to the anchored section when the URL has a
 * hash, otherwise reset to the top. Instant on purpose — the global
 * `scroll-behavior: smooth` is gone, so a route change does not animate.
 * `ready` keeps it quiet while the entrance overlay still covers the site.
 */
function ScrollManager({ ready }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!ready) return undefined;

    let frame = 0;
    let attempts = 0;

    const scroll = () => {
      if (hash) {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) {
          target.scrollIntoView({ block: 'start' });
          return;
        }
        // The section may not be mounted yet (lazy routes): retry on next frames
        if (attempts++ < 10) {
          frame = requestAnimationFrame(scroll);
          return;
        }
      }
      window.scrollTo(0, 0);
    };

    scroll();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, ready]);

  return null;
}

function App() {
  const [showEntrance, setShowEntrance] = useState(shouldShowEntrance);
  // Valor estable de la sesión: la entrada ya hizo la presentación de la marca
  const [entranceShowcased] = useState(showEntrance);

  const handleEnter = () => setShowEntrance(false);

  useEffect(() => {
    if (!showEntrance) return undefined;

    // Marcamos la sesión al mostrarla (no al cerrarla): recargar durante la
    // intro tampoco la repite.
    try {
      sessionStorage.setItem(ENTRANCE_STORAGE_KEY, '1');
    } catch {
      /* navegación privada sin sessionStorage */
    }

    const timer = setTimeout(() => setShowEntrance(false), ENTRANCE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [showEntrance]);

  return (
    <BrowserRouter>
      <EntranceVisibleContext.Provider value={showEntrance}>
        <EntranceShowcasedContext.Provider value={entranceShowcased}>
          <ScrollManager ready={!showEntrance} />
          <CustomCursor />

          {/* Mientras el telón está arriba, el contenido de abajo queda inerte:
              el foco y los lectores de pantalla no entran a lo que no se ve. */}
          <div inert={showEntrance ? true : undefined}>
            <a className="skip-link" href="#contenido">
              Saltar al contenido
            </a>

            {/* El sitio se renderiza siempre por debajo: la entrada es un overlay,
                no un bloqueo. Antes las rutas esperaban 4,2 s y el LCP terminaba
                siendo el hero, a 5,4 s de la carga. */}
            <ErrorBoundary>
              <Suspense
                fallback={
                  <div className="route-loader" role="status">
                    Cargando
                  </div>
                }
              >
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/coleccion/:slug" element={<CollectionDetail />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </div>

          <AnimatePresence mode="wait">
            {showEntrance && <Entrance key="entrance" onEnter={handleEnter} />}
          </AnimatePresence>
        </EntranceShowcasedContext.Provider>
      </EntranceVisibleContext.Provider>
    </BrowserRouter>
  );
}

export default App;
