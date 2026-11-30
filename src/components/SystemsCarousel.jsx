import { useCallback, useEffect, useRef, useState } from 'react';
import ProgressiveImage from './ProgressiveImage';
import './SystemsCarousel.css';

/**
 * Carrusel horizontal de detalles de sistema.
 *
 * Scroll-snap nativo (funciona con touch/trackpad sin JS) más dos botones que
 * avanzan de a un ítem. Sin dependencias: el sitio no trae ninguna librería de
 * carruseles y 4 fotos no justifican una.
 *
 * El destino vive en un ref, no en el estado: si dependiera del estado, dos
 * clics seguidos leerían el mismo índice y no avanzarían. `lockRef` marca una
 * ventana en la que el scroll programático manda, para que el listener no
 * pise el índice con una posición intermedia de la animación.
 */
export default function SystemsCarousel({ images = [] }) {
  const trackRef = useRef(null);
  const targetRef = useRef(0);
  const lockRef = useRef(0);
  const [index, setIndex] = useState(0);

  const count = images.length;

  const step = useCallback(
    (delta) => {
      const track = trackRef.current;
      if (!track || count === 0) return;
      const next = Math.max(0, Math.min(targetRef.current + delta, count - 1));
      targetRef.current = next;
      setIndex(next);
      lockRef.current = Date.now() + 600;
      const item = track.children[next];
      if (item) track.scrollTo({ left: item.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    },
    [count]
  );

  // El índice también sigue al usuario cuando desliza con el dedo o la rueda.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || count === 0) return undefined;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (Date.now() < lockRef.current) return;
        const items = [...track.children];
        let closest = 0;
        let best = Infinity;
        items.forEach((item, i) => {
          const distance = Math.abs(item.offsetLeft - track.offsetLeft - track.scrollLeft);
          if (distance < best) {
            best = distance;
            closest = i;
          }
        });
        targetRef.current = closest;
        setIndex(closest);
      });
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', onScroll);
    };
  }, [count]);

  if (count === 0) return null;

  return (
    <div className="systems-carousel">
      <div
        className="systems-carousel__track"
        ref={trackRef}
        role="group"
        aria-roledescription="carrusel"
        aria-label="Detalles de los sistemas modulares"
      >
        {images.map((image, i) => (
          <figure
            key={image.src}
            className="systems-carousel__item"
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${count}`}
          >
            <ProgressiveImage
              src={image.src}
              srcSet={image.srcSet}
              avifSrcSet={image.avifSrcSet}
              sizes="(max-width: 768px) 78vw, 368px"
              tinySrc={image.tiny}
              width={image.width}
              height={image.height}
              alt={image.alt}
            />
            <span className="systems-carousel__index" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            {image.caption && (
              <figcaption className="systems-carousel__caption">{image.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>

      <div className="systems-carousel__controls">
        <button
          type="button"
          className="systems-carousel__button"
          onClick={() => step(-1)}
          disabled={index <= 0}
          aria-label="Detalle anterior"
        >
          ←
        </button>
        <span className="systems-carousel__counter" aria-live="polite">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
        <button
          type="button"
          className="systems-carousel__button"
          onClick={() => step(1)}
          disabled={index >= count - 1}
          aria-label="Detalle siguiente"
        >
          →
        </button>
      </div>
    </div>
  );
}
