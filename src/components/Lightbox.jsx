import { useEffect, useRef, useState } from 'react';
import { m } from 'framer-motion';
import { EASE } from '../lib/motion';
import './Lightbox.css';

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <line x1="6" y1="6" x2="18" y2="18" />
    <line x1="18" y1="6" x2="6" y2="18" />
  </svg>
);

const ChevronIcon = ({ dir }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <polyline points={dir === 'prev' ? '15,5 8,12 15,19' : '9,5 16,12 9,19'} />
  </svg>
);

/**
 * Visor de imágenes a pantalla completa.
 *
 * - Teclado: ← / → para navegar, Esc para cerrar, Tab queda atrapado dentro.
 * - Ficha del look: número, caption, técnica y materiales de la colección.
 * - "Ver detalle" amplía la foto sobre el punto de interés de cada imagen.
 * - Bloquea el scroll del fondo y devuelve el foco al elemento que lo abrió.
 * - Clic en el fondo cierra; clic en la foto no.
 */
export default function Lightbox({ images, index, onClose, onStep, meta }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  // Índice con detalle ampliado: al navegar a otro look vuelve a vista completa.
  const [detailIndex, setDetailIndex] = useState(null);
  const image = images[index];
  const detail = detailIndex === index;

  // El efecto de abajo se monta una sola vez: si dependiera de los callbacks,
  // cada paso de imagen lo reiniciaría, robaría el foco otra vez y guardaría
  // como "disparador" el botón del visor en lugar de la miniatura.
  const onCloseRef = useRef(onClose);
  const onStepRef = useRef(onStep);

  useEffect(() => {
    onCloseRef.current = onClose;
    onStepRef.current = onStep;
  }, [onClose, onStep]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (event.key === 'ArrowRight') {
        onStepRef.current(1);
        return;
      }
      if (event.key === 'ArrowLeft') {
        onStepRef.current(-1);
        return;
      }
      if (event.key !== 'Tab') return;

      // Trampa de foco: el diálogo es modal
      const focusables = dialogRef.current?.querySelectorAll('button:not([disabled])');
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      // El fondo sigue `inert` hasta que React termina de desmontar el visor:
      // restaurar el foco en el siguiente frame garantiza que ya sea enfocable.
      requestAnimationFrame(() => {
        if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
          previouslyFocused.focus();
        }
      });
    };
  }, []);

  if (!image) return null;

  return (
    <m.div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Imagen ${index + 1} de ${images.length}: ${image.alt}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      onClick={onClose}
    >
      <m.figure
        className="lightbox__frame"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.3, ease: EASE }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="lightbox__stage">
          <img
            className={`lightbox__image${detail ? ' lightbox__image--detail' : ''}`}
            style={{ transformOrigin: image.detailFocus || '50% 50%' }}
            src={image.src}
            srcSet={image.srcSet}
            sizes="100vw"
            alt={image.alt}
            width={image.width}
            height={image.height}
            decoding="async"
          />
        </div>
        <figcaption className="lightbox__ficha">
          <p className="lightbox__look">
            Look {String(index + 1).padStart(2, '0')}
            <span aria-hidden="true"> / </span>
            {String(images.length).padStart(2, '0')}
          </p>
          {image.caption && <p className="lightbox__caption">{image.caption}</p>}
          {(meta?.techniques || meta?.materials) && (
            <dl className="lightbox__specs">
              {meta.techniques && (
                <div>
                  <dt>Técnica</dt>
                  <dd>{meta.techniques}</dd>
                </div>
              )}
              {meta.materials && (
                <div>
                  <dt>Materiales</dt>
                  <dd>{meta.materials}</dd>
                </div>
              )}
            </dl>
          )}
          <button
            type="button"
            className="lightbox__detail-toggle"
            aria-pressed={detail}
            onClick={() => setDetailIndex(detail ? null : index)}
          >
            {detail ? 'Vista completa' : 'Ver detalle'}
          </button>
        </figcaption>
      </m.figure>

      <button
        ref={closeRef}
        type="button"
        className="lightbox__close"
        onClick={onClose}
        aria-label="Cerrar visor"
      >
        <CloseIcon />
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={(event) => {
              event.stopPropagation();
              onStep(-1);
            }}
            aria-label="Imagen anterior"
          >
            <ChevronIcon dir="prev" />
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={(event) => {
              event.stopPropagation();
              onStep(1);
            }}
            aria-label="Imagen siguiente"
          >
            <ChevronIcon dir="next" />
          </button>
        </>
      )}
    </m.div>
  );
}
