import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState, lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import NotFound from './pages/NotFound';
import CustomCursor from './components/CustomCursor';
import ErrorBoundary from './components/ErrorBoundary';
import { EntranceShowcasedContext, EntranceVisibleContext } from './lib/entrance';
import {
  ENTRANCE_DURATION_MS,
  ENTRANCE_STORAGE_KEY,
  AMULETO_INTRO_DURATION_MS,
  AMULETO_INTRO_STORAGE_KEY,
} from './lib/constants';

const CollectionDetail = lazy(() => import('./pages/CollectionDetail'));
// Las intros son decorativas y solo se muestran una vez por sesión (nunca con
// reduced motion): se cargan aparte para no pagarlas al navegar por el sitio.
const Entrance = lazy(() => import('./components/Entrance'));
const AmuletoIntro = lazy(() => import('./components/AmuletoIntro'));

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
 * La intro de Amuleto: igual lógica que la entrada, con su propia marca. Solo
 * aplica en la ruta de Amuleto; en cualquier otra ruta no se consulta.
 */
function shouldShowAmuletoIntro() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem(AMULETO_INTRO_STORAGE_KEY);
  } catch {
    return true;
  }
}

/**
 * Scroll handling on navigation: jump to the anchored section when the URL has a
 * hash, otherwise reset to the top. Instant on purpose — the global
 * `scroll-behavior: smooth` is gone, so a route change does not animate.
 * `ready` keeps it quiet while an intro overlay still covers the site.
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

/**
 * Decide qué intro se muestra según la ruta:
 *  - /coleccion/amuleto → la marca de la colección (reemplaza la telaraña ahí).
 *  - cualquier otra ruta → la telaraña global, una vez por sesión.
 * Mientras cualquiera de las dos cubre el sitio, el contenido queda inert.
 */
function IntroController() {
  const { pathname } = useLocation();
  const isAmuleto = pathname === '/coleccion/amuleto';

  // La telaraña no se muestra en la ruta de Amuleto: la marca la reemplaza.
  const [showEntrance, setShowEntrance] = useState(() => shouldShowEntrance() && !isAmuleto);
  const [entranceShowcased] = useState(showEntrance);

  // La intro de Amuleto ya se vio (y se completó/salteó) en esta sesión.
  // En la ruta de Amuleto al cargar se resuelve con la marca de sesión; si la
  // sesión empieza en otra ruta, empieza en false y recién se marca al entrar.
  const [amuletoIntroPlayed, setAmuletoIntroPlayed] = useState(() =>
    isAmuleto ? !shouldShowAmuletoIntro() : false
  );

  const handleEnter = () => setShowEntrance(false);
  const handleAmuletoEnter = () => setAmuletoIntroPlayed(true);

  const showAmuletoIntro = isAmuleto && !amuletoIntroPlayed;

  useEffect(() => {
    if (!showEntrance) return undefined;

    try {
      sessionStorage.setItem(ENTRANCE_STORAGE_KEY, '1');
    } catch {
      /* navegación privada sin sessionStorage */
    }

    const timer = setTimeout(() => setShowEntrance(false), ENTRANCE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [showEntrance]);

  useEffect(() => {
    if (!showAmuletoIntro) return undefined;

    try {
      sessionStorage.setItem(AMULETO_INTRO_STORAGE_KEY, '1');
    } catch {
      /* navegación privada sin sessionStorage */
    }

    const timer = setTimeout(() => setAmuletoIntroPlayed(true), AMULETO_INTRO_DURATION_MS);
    return () => clearTimeout(timer);
  }, [showAmuletoIntro]);

  const covered = showEntrance || showAmuletoIntro;

  return (
    <EntranceVisibleContext.Provider value={covered}>
      <EntranceShowcasedContext.Provider value={entranceShowcased}>
        <ScrollManager ready={!covered} />
        <CustomCursor />

        {/* Mientras un telón está arriba, el contenido de abajo queda inerte:
            el foco y los lectores de pantalla no entran a lo que no se ve. */}
        <div inert={covered ? true : undefined}>
          <a className="skip-link" href="#contenido">
            Saltar al contenido
          </a>

          {/* El sitio se renderiza siempre por debajo: la intro es un overlay,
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

        <Suspense fallback={null}>
          <AnimatePresence mode="wait">
            {showEntrance && <Entrance key="entrance" onEnter={handleEnter} />}
            {showAmuletoIntro && <AmuletoIntro key="amuleto-intro" onEnter={handleAmuletoEnter} />}
          </AnimatePresence>
        </Suspense>
      </EntranceShowcasedContext.Provider>
    </EntranceVisibleContext.Provider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <IntroController />
    </BrowserRouter>
  );
}

export default App;
