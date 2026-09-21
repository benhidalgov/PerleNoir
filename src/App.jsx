import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect, useState, lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import Entrance from './components/Entrance';
import CustomCursor from './components/CustomCursor';

const CollectionDetail = lazy(() => import('./pages/CollectionDetail'));

/* Scroll to top on route change */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const [showEntrance, setShowEntrance] = useState(true);

  const handleEnter = () => {
    setShowEntrance(false);
  };

  // Manage entrance timing securely in the root level
  useEffect(() => {
    if (showEntrance) {
      // Automatic smooth transition after 4.2 seconds of intro
      const timer = setTimeout(() => setShowEntrance(false), 4200);
      return () => clearTimeout(timer);
    }
  }, [showEntrance]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <CustomCursor />
      
      <AnimatePresence mode="wait">
        {showEntrance && <Entrance key="entrance" onEnter={handleEnter} />}
      </AnimatePresence>
      
      {!showEntrance && (
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/coleccion/:slug" element={<CollectionDetail />} />
          </Routes>
        </Suspense>
      )}
    </BrowserRouter>
  );
}

export default App;
