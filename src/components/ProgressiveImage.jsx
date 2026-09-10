import { useState } from 'react';
import './ProgressiveImage.css';

/**
 * ProgressiveImage — Loads a tiny blur placeholder first,
 * then fades in the full-size image once loaded.
 */
export default function ProgressiveImage({
  src,
  tinySrc,
  alt,
  className = '',
  style = {},
  ...props
}) {
  const [loaded, setLoaded] = useState(false);
  const [prevSrc, setPrevSrc] = useState(src);

  if (prevSrc !== src) {
    setPrevSrc(src);
    setLoaded(false);
  }

  return (
    <div className={`progressive-image ${className}`} style={style}>
      {/* Tiny blur placeholder */}
      {tinySrc && (
        <img
          src={tinySrc}
          alt=""
          aria-hidden="true"
          className="progressive-image__placeholder"
        />
      )}

      {/* Shimmer skeleton when no tiny src */}
      {!tinySrc && !loaded && (
        <div className="progressive-image__skeleton" />
      )}

      {/* Full image */}
      <img
        src={src}
        alt={alt}
        className={`progressive-image__full ${loaded ? 'progressive-image__full--loaded' : ''}`}
        onLoad={() => setLoaded(true)}
        loading="lazy"
        decoding="async"
        {...props}
      />
    </div>
  );
}
