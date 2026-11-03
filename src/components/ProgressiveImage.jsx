import { useCallback, useState } from 'react';
import './ProgressiveImage.css';

/**
 * ProgressiveImage — carga un placeholder diminuto (20 px) y encima la imagen
 * real, eligiendo la variante adecuada con srcSet/sizes y AVIF cuando existe.
 */
export default function ProgressiveImage({
  src,
  srcSet,
  avifSrcSet,
  sizes,
  tinySrc,
  alt,
  width,
  height,
  priority = false,
  className = '',
  style = {},
  ...props
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [prevSrc, setPrevSrc] = useState(src);

  if (prevSrc !== src) {
    setPrevSrc(src);
    setLoaded(false);
    setFailed(false);
  }

  // Red de seguridad: si la imagen ya venía en caché, el evento load puede no
  // llegar nunca y quedaría invisible. El ref de callback corre en el commit,
  // así que acá sí se puede consultar `complete`.
  const measureRef = useCallback((node) => {
    if (node?.complete && node.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div
      className={`progressive-image ${failed ? 'progressive-image--failed' : ''} ${className}`}
      style={style}
    >
      {/* Placeholder borroso: queda visible hasta que la imagen real carga */}
      {tinySrc && (
        <img
          src={tinySrc}
          alt=""
          aria-hidden="true"
          className="progressive-image__placeholder"
        />
      )}

      {/* Skeleton cuando no hay placeholder */}
      {!tinySrc && !loaded && <div className="progressive-image__skeleton" />}

      <picture>
        {avifSrcSet && <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />}
        <img
          ref={measureRef}
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          className={`progressive-image__full ${loaded ? 'progressive-image__full--loaded' : ''}`}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          {...props}
        />
      </picture>
    </div>
  );
}
