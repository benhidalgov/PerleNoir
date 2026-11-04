import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { m, useMotionValue, useSpring } from 'framer-motion';
import './CustomCursor.css';

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  // Sin cursor propio en táctil ni con prefers-reduced-motion: un elemento que
  // persigue el mouse es justo lo que esa preferencia pide evitar.
  const [isEnabled] = useState(
    () => !window.matchMedia('(pointer: coarse)').matches && !prefersReducedMotion()
  );

  const { pathname } = useLocation();
  // En Amuleto el cursor es un nudo Pan Chang (talismán de la colección);
  // el resto del sitio conserva el corazón victoriano.
  const isAmuleto = pathname === '/coleccion/amuleto';

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Ultra-responsive, zero-lag spring physics for 120Hz/144Hz buttery tracking
  const springConfig = { damping: 32, stiffness: 650, mass: 0.15 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (!isEnabled) return undefined;

    // El CSS oculta el cursor nativo solo con esta clase: si el JS falla, el
    // usuario conserva el cursor del sistema.
    document.documentElement.classList.add('has-custom-cursor');

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    };

    const isInteractive = (t) =>
      !!t && !!(t.closest?.('a, button') || t.classList?.contains('clickable'));

    const handleMouseOver = (e) => setIsHovering(isInteractive(e.target));

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', moveCursor, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, isEnabled]);

  if (!isEnabled) {
    return null;
  }

  return (
    <m.div
      className={[
        'victorian-heart',
        isHovering ? 'victorian-heart--hover' : '',
        isAmuleto ? 'victorian-heart--amuleto' : '',
      ].filter(Boolean).join(' ')}
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        opacity: isVisible ? 1 : 0,
      }}
      animate={{
        scale: isHovering ? 1.15 : 1,
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 400 }}
    >
      <svg
        viewBox="0 0 40 40"
        width="40"
        height="40"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <radialGradient id="pearlGrad" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="15%" stopColor="#94A3B8" />
            <stop offset="40%" stopColor="#334155" />
            <stop offset="100%" stopColor="#020617" />
          </radialGradient>
        </defs>

        {/* Glow behind the drawing (visible on hover) */}
        <m.circle
          cx="20" cy="20" r="16"
          fill="var(--color-red)"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: isHovering ? 0.35 : 0, scale: isHovering ? 1.2 : 0.5 }}
          transition={{ duration: 0.3 }}
          style={{ filter: 'blur(8px)' }}
        />

        {isAmuleto ? (
          /* Nudo Pan Chang (nudo eterno): tejido entrelazado con over/under,
             lazos en los tres lados libres y tassel colgando al ancla de clic. */
          <g stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <g strokeWidth="1.2">
              {/* Tejido 2×2: gaps en los cruces para simular el paso de la hebra */}
              <path d="M 10,11 H 24.4 M 27.6,11 H 30" />
              <path d="M 10,17 H 12.4 M 15.6,17 H 30" />
              <path d="M 14,6 V 9.4 M 14,12.6 V 22" />
              <path d="M 26,6 V 15.4 M 26,18.6 V 22" />
              {/* Lazos: arriba, izquierda, derecha, abajo */}
              <path d="M 14,6 C 14,2 26,2 26,6" />
              <path d="M 10,11 C 6,11 6,17 10,17" />
              <path d="M 30,11 C 34,11 34,17 30,17" />
              <path d="M 14,22 C 14,26 26,26 26,22" />
            </g>
            {/* Tassel: se balancea en hover desde el punto de suspensión */}
            <m.g
              animate={isHovering ? { rotate: [0, 14, -12, 10, -6, 0] } : { rotate: 0 }}
              transition={isHovering ? { repeat: Infinity, duration: 2.2, ease: 'easeInOut' } : { duration: 0.4 }}
              style={{ originX: '20px', originY: '25px' }}
            >
              <path d="M 20,25 V 32" strokeWidth="1.2" />
              <path d="M 20,32 L 17,35.5 M 20,32 V 36 M 20,32 L 23,35.5" strokeWidth="1" />
            </m.g>
          </g>
        ) : (
          <>
            {/* Entwined thorn vines composing the heart shape */}
            <path
              d="M 20,36 C 20,36 6,24 6,12 C 6,6 13,6 20,12 C 27,6 34,6 34,12 C 34,24 20,36 20,36 Z"
              fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
            />
            <path
              d="M 20,34 C 20,34 8,24 8,13 C 8,8 14,8 20,12 C 26,8 32,8 32,13 C 32,24 20,34 20,34 Z"
              fill="none" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" strokeDasharray="3 2"
            />
            <path
              d="M 20,38 C 20,38 4,24 4,11 C 4,4 12,4 20,12 C 28,4 36,4 36,11 C 36,24 20,38 20,38 Z"
              fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round"
            />

            {/* Thorns (Espinas) sticking out */}
            <g stroke="currentColor" strokeWidth="1" strokeLinecap="round">
              {/* Left side */}
              <path d="M 12,8 L 8,4 L 13,9" />
              <path d="M 6,15 L 2,14 L 7,17" />
              <path d="M 9,23 L 5,26 L 11,25" />
              <path d="M 15,30 L 11,34 L 16,31" />
              {/* Right side */}
              <path d="M 28,8 L 32,4 L 27,9" />
              <path d="M 34,15 L 38,14 L 33,17" />
              <path d="M 31,23 L 35,26 L 29,25" />
              <path d="M 25,30 L 29,34 L 24,31" />
            </g>

            {/* The Black Pearl swinging from the top intersection */}
            <m.g
              animate={isHovering ? { rotate: [0, 14, -12, 10, -6, 0] } : { rotate: 0 }}
              transition={isHovering ? { repeat: Infinity, duration: 2.2, ease: "easeInOut" } : { duration: 0.4 }}
              style={{ originX: '20px', originY: '12px' }}
            >
              <line x1="20" y1="12" x2="20" y2="19" stroke="currentColor" strokeWidth="0.8" />
              <circle cx="20" cy="21.5" r="2.5" fill="url(#pearlGrad)" />
            </m.g>
          </>
        )}

        {/* Ancla de clic: el punto exacto donde se hace click, siempre visible */}
        <circle cx="20" cy="36" r="5" fill="none" stroke="currentColor" strokeWidth="1.25" opacity="0.75" />
        <circle cx="20" cy="36" r="1.5" fill="currentColor" />
      </svg>
    </m.div>
  );
}
