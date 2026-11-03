/**
 * Collections Data — Perle Noire
 *
 * Las rutas, los anchos y las dimensiones de las imágenes NO se escriben acá:
 * las genera scripts/optimize-images.mjs en src/data/images.manifest.json y se
 * cruzan con estos datos editoriales.
 *
 * Para agregar una colección:
 * 1. Poné los originales en raw/collections/<slug>/
 * 2. Corré: node scripts/optimize-images.mjs
 * 3. Agregá la entrada acá abajo. En `images`, `file` es el nombre del original
 *    sin extensión (ej. "SESION-02-22 (1)") y `coverFile` marca la portada.
 *
 * Este archivo solo aporta texto: título, descripción, alts, captions y detalles.
 */

import manifest from './images.manifest.json';
import { assetToImage } from '../lib/imageUrls';

const collections = [
  {
    id: 1,
    slug: 'umbral-de-lucidez',
    title: 'Umbral de Lucidez',
    subtitle: 'Donde la claridad nace de la oscuridad',
    description:
      'Una colección que explora el momento exacto entre el sueño y la vigilia, ' +
      'donde la consciencia emerge de las sombras. Cada prenda captura esa dualidad — ' +
      'lo delicado del despertar y la fuerza de quien se atreve a ver con claridad. ' +
      'Texturas envolventes, siluetas que abrazan y detalles que susurran historias ' +
      'de transformación personal.',
    tag: 'Colección 2025',
    year: '2025',
    coverFile: 'SESION-02-21',
    images: [
      {
        file: 'SESION-02-21',
        alt: 'Corsé burgundy con mangas de encaje negro y lazo',
        caption: 'Corsé estructurado con encaje negro',
      },
      {
        file: 'SESION-02-22 (1)',
        alt: 'Vestido burgundy con encaje, sentada en contemplación',
        caption: 'Silueta envolvente con capas de tul',
      },
      {
        file: 'SESION-02-26',
        alt: 'Dos modelos sentadas bajo jacarandá en flor',
        caption: 'Dualidad — lo oscuro y lo luminoso',
      },
      {
        file: 'SESION-02-14',
        alt: 'Modelo con cabello rosa, tocado de encaje negro y collar de perlas',
        caption: 'Tocado de encaje con perlas artesanales',
      },
      {
        file: 'SESION-02-19',
        alt: 'Modelo con cabello rosa mirando a cámara, collar de perlas',
        caption: 'La dulzura dentro de la penumbra',
      },
      {
        file: 'SESION-02-24',
        alt: 'Corsé burgundy con falda de capas y lazo en cabeza',
        caption: 'Construcción artesanal con detalle de lazo',
      },
      {
        file: 'SESION-02-36',
        alt: 'Dos modelos sentadas en el pasto, mirándose',
        caption: 'Complicidad entre sombras',
      },
      {
        file: 'SESION-02-45',
        alt: 'Dos modelos sentadas en banca bajo jacarandá',
        caption: 'De la sombra nace nuestro brillo',
      },
      {
        file: 'SESION-02-7',
        alt: 'Detalle de corsé burgundy con blusa de encaje',
        caption: 'Detalle de textura y estructura',
      },
    ],
    details: [
      { label: 'Temporada', value: '2025' },
      { label: 'Piezas', value: '5' },
      { label: 'Técnicas', value: 'Corsé, Encaje, Tul' },
      { label: 'Materiales', value: 'Encaje, Satén, Perlas' },
    ],
    // Créditos de la colección. Si el array está vacío no se renderiza nada.
    // Ejemplo:
    //   { label: 'Fotografía', value: 'Nombre Apellido' },
    //   { label: 'Styling', value: 'Nombre Apellido' },
    //   { label: 'Modelos', value: 'Nombre, Nombre' },
    credits: [],
  },
  {
    id: 2,
    slug: 'amuleto',
    title: 'Amuleto',
    subtitle: 'Lo que se lleva cerca para no perderse',
    description:
      'Colección en preparación. Una pieza pensada como talismán: ' +
      'detalle, materia y recuerdo guardados contra el cuerpo. ' +
      'El texto final se define junto a la dirección de arte.',
    tag: 'Colección 2026',
    year: '2026',
    // Tema propio de la colección: agrega collection-detail--<theme> en la
    // página y project-card__image--<theme> en la tarjeta del home.
    // La paleta vive en CollectionDetail.css / Projects.css (bloque Amuleto).
    theme: 'amuleto',
    // Sin imágenes por ahora: la tarjeta usa el gradiente de reserva y la
    // galería muestra el estado "Próximamente". Al tener fotos:
    // 1. Poné los originales en raw/collections/amuleto/
    // 2. Corré: node scripts/optimize-images.mjs
    // 3. Agregá coverFile e images arriba.
    images: [],
    details: [
      { label: 'Temporada', value: '2026' },
      { label: 'Estado', value: 'En preparación' },
    ],
    credits: [],
  },
];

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

  return {
    ...collection,
    images,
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
