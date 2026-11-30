import { useEffect } from 'react';
import { m } from 'framer-motion';
import { EASE } from '../lib/motion';
import AmuletoMark from './AmuletoMark';
import './AmuletoIntro.css';

/**
 * Intro de la colección Amuleto: la marca aparece gigante en el centro, forma
 * por forma, y cuando termina se inscribe AMULETO debajo. El overlay sale con
 * fade + blur + scale (igual que la telaraña del sitio). Click/Enter/Esc la
 * saltean; no se monta con prefers-reduced-motion (lo decide App).
 */
export default function AmuletoIntro({ onEnter }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === 'Escape') onEnter?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onEnter]);

  return (
    <m.div
      className="amuleto-intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
      transition={{ duration: 0.45, ease: EASE }}
      onClick={() => onEnter?.()}
    >
      <AmuletoMark className="amuleto-intro__mark amuleto-mark--stagger" />
      <m.h1
        className="amuleto-intro__title"
        initial={{ opacity: 0, filter: 'blur(10px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.9, delay: 1.4, ease: EASE }}
      >
        AMULETO
      </m.h1>
    </m.div>
  );
}
