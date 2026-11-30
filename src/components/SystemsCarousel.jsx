import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import ProgressiveImage from './ProgressiveImage';
import './SystemsCarousel.css';

/**
 * Geometría real del track: en qué parada termina el scroll y cuántas fotos
 * caben a la vez.
 *
 * `last` no es `count - 1`: el scroll se corta donde termina la última foto y
 * el navegador recorta a `max` cualquier snap que se pase, así que la última
 * parada es simplemente el snap más cercano al final del scroll. En desktop
 * entran 3 de 4 y solo hay 2 paradas. Contarlo desde el DOM deja que el mismo
 * código sirva en mobile, donde caben ~1.3 y hay más paradas.
 */
function measure(track) {
  const items = [...track.children];
  if (items.length === 0) return { last: 0, visible: 1 };

  const origin = track.offsetLeft;
  const max = track.scrollWidth - track.clientWidth;
  let last = 0;
  let best = Infinity;
  items.forEach((item, i) => {
    const distance = Math.abs(item.offsetLeft - origin - max);
    if (distance < best) {
      best = distance;
      last = i;
    }
  });

  const width = items[0].getBoundingClientRect().width;
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  const visible = Math.max(1, Math.ceil((track.clientWidth + gap) / (width + gap)));
  return { last, visible };
}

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
  const [last, setLast] = useState(0);
  const [visible, setVisible] = useState(0);

  const count = images.length;

  const step = useCallback(
    (delta) => {
      const track = trackRef.current;
      if (!track || count === 0) return;
      const { last: maxIndex } = measure(track);
      const next = Math.max(0, Math.min(targetRef.current + delta, maxIndex));
      targetRef.current = next;
      setIndex(next);
      lockRef.current = Date.now() + 600;
      const item = track.children[next];
      if (item) track.scrollTo({ left: item.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    },
    [count]
  );

  // El índice también sigue al usuario cuando desliza con el dedo o la rueda.
  // Layout effect: la medición corre antes del primer paint, así el contador
  // nunca pinta un rango equivocado.
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || count === 0) return undefined;

    let frame = 0;
    const sync = () => {
      const geometry = measure(track);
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
      setLast(geometry.last);
      setVisible(geometry.visible);
      setIndex(closest);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (Date.now() < lockRef.current) return;
        sync();
      });
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [count]);

  if (count === 0) return null;

  // Rango de fotos en pantalla: dice lo que realmente se ve en cada parada.
  const from = index + 1;
  const to = Math.max(from, Math.min(index + visible, count));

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
          {String(from).padStart(2, '0')} — {String(to).padStart(2, '0')}
        </span>
        <button
          type="button"
          className="systems-carousel__button"
          onClick={() => step(1)}
          disabled={index >= last}
          aria-label="Detalle siguiente"
        >
          →
        </button>
      </div>
    </div>
  );
}
