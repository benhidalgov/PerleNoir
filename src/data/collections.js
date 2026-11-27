/**
 * Collections Data — Perle Noire
 *
 * Las rutas, los anchos y las dimensiones de las imágenes NO se escriben acá:
 * las genera scripts/optimize-images.mjs en src/data/images.manifest.json y se
 * cruzan con los datos editoriales definidos en ./collections.data.js.
 *
 * Para agregar una colección:
 * 1. Poné los originales en raw/collections/<slug>/
 * 2. Corré: node scripts/optimize-images.mjs
 * 3. Agregá la entrada en src/data/collections.data.js. En `images`, `file` es el nombre
 *    del original sin extensión (ej. "SESION-02-22 (1)") y `coverFile` marca la portada.
 */

import manifest from './images.manifest.json';
import { assetToImage } from '../lib/imageUrls';
import collectionsData from './collections.data.js';

const collections = collectionsData;

/**
 * Cruza la entrada editorial con el manifiesto generado. Si una imagen está en
 * los datos pero no en el manifiesto (falta correr el script), se descarta con
 * un aviso en consola en vez de romper el render.
 */
function withImages(collection) {
  const assets = manifest.collections?.[collection.slug]?.images ?? {};

  const resolve = ({ file, alt, caption }) => {
    // Entrada sin imagen todavía (colección en preparación): sin aviso.
    if (!file) return null;
    const asset = assets[file];
    if (!asset) {
      console.warn(
        `[collections] "${file}" no está en images.manifest.json para "${collection.slug}". ` +
          'Corré: node scripts/optimize-images.mjs'
      );
      return null;
    }

    const image = assetToImage(asset);
    return image ? { ...image, alt, caption } : null;
  };

  const images = (collection.images ?? []).map(resolve).filter(Boolean);
  const cover =
    resolve({ file: collection.coverFile, alt: collection.title }) ?? images[0] ?? null;

  // Sistemas modulares: misma resolución que images (srcset AVIF/WebP + blur-up).
  const systems = (collection.systems ?? []).map((system) => ({
    ...system,
    image: resolve({ file: system.file, alt: system.alt }),
  }));

  // Carrusel de detalles de la sección de sistemas.
  const systemsGallery = (collection.systemsGallery ?? [])
    .map((image) => resolve(image))
    .filter(Boolean);

  return {
    ...collection,
    images,
    systems,
    systemsGallery,
    cover,
    coverImage: cover?.src ?? null,
    coverImageSrcSet: cover?.srcSet,
    coverImageAvifSrcSet: cover?.avifSrcSet,
    coverImageTiny: cover?.tiny,
    coverWidth: cover?.width,
    coverHeight: cover?.height,
  };
}

export function getCollections() {
  return collections.map(withImages);
}

export function getCollectionBySlug(slug) {
  const collection = collections.find((c) => c.slug === slug);
  return collection ? withImages(collection) : null;
}

export default collections;
