import manifest from './images.manifest.json';
import { assetToImage } from '../lib/imageUrls';

/**
 * Retrato de la sección "Sobre Mí".
 *
 * Devuelve null mientras no exista `raw/sobre-mi.jpg` (o .png) y no se corra
 * `node scripts/optimize-images.mjs`; en ese caso About muestra el placeholder.
 */
export function getPortrait() {
  return assetToImage(manifest.portrait);
}
