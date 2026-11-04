/**
 * Pure editorial collections data — Perle Noire
 *
 * Single structured source of truth for collection metadata.
 * Zero runtime dependencies (no manifest or asset resolution).
 * Consumed by:
 * - src/data/collections.js (crosses with image manifest for UI)
 * - vite.config.js (sitemap generation, slug validation, route prerendering)
 */

export const collectionsData = [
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
        // Punto de la foto que se amplía al pedir "Ver detalle" en el visor.
        detailFocus: '50% 58%',
      },
      {
        file: 'SESION-02-22 (1)',
        alt: 'Vestido burgundy con encaje, sentada en contemplación',
        caption: 'Silueta envolvente con capas de tul',
        detailFocus: '50% 62%',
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
        detailFocus: '50% 30%',
      },
      {
        file: 'SESION-02-19',
        alt: 'Modelo con cabello rosa mirando a cámara, collar de perlas',
        caption: 'La dulzura dentro de la penumbra',
        detailFocus: '50% 32%',
      },
      {
        file: 'SESION-02-24',
        alt: 'Corsé burgundy con falda de capas y lazo en cabeza',
        caption: 'Construcción artesanal con detalle de lazo',
        detailFocus: '50% 55%',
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
        detailFocus: '50% 50%',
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
      'Colección en preparación. ',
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

export default collectionsData;
