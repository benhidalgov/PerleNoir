/**
 * Puente entre el manifiesto generado (scripts/optimize-images.mjs) y las props
 * de <ProgressiveImage>: rutas con BASE_URL, srcSet y dimensiones.
 */

// '/' salvo que el sitio se despliegue en un subdirectorio
const BASE = import.meta.env.BASE_URL;

export const imageUrl = (relative) => `${BASE}${relative}`;

export const toSrcSet = (variants = []) =>
  variants.map(({ w, src }) => `${imageUrl(src)} ${w}w`).join(', ');

/** Normaliza una entrada del manifiesto. Devuelve null si no hay nada usable. */
export function assetToImage(asset) {
  if (!asset?.webp?.length) return null;

  const largest = asset.webp[asset.webp.length - 1];

  return {
    width: asset.width,
    height: asset.height,
    src: imageUrl(largest.src),
    srcSet: toSrcSet(asset.webp),
    avifSrcSet: toSrcSet(asset.avif),
    tiny: imageUrl(asset.tiny),
  };
}
