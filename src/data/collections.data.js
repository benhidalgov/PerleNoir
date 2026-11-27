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
      'Colección de vestuario autoral diseñada para el acompañamiento emocional ' +
      'de personas con ansiedad social, integrando recursos sensoriales ocultos ' +
      'y desmontables que buscan brindar confort y seguridad en la vida cotidiana.',
    tag: 'Colección 2026',
    year: '2026',
    // Tema propio de la colección: agrega collection-detail--<theme> en la
    // página y project-card__image--<theme> en la tarjeta del home.
    // La paleta vive en CollectionDetail.css / Projects.css (bloque Amuleto).
    theme: 'amuleto',
    coverFile: '10 (1)',
    images: [
      {
        file: '1 (1)',
        alt: 'Detalle de la blusa rosa con placa dorada Amuleto y colgante de corazón',
        caption: 'Placa Amuleto — la firma de la colección',
      },
      {
        file: '10 (1)',
        alt: 'Modelo con cabello rosado sentada en una banca de piedra con la blusa rosa',
        caption: 'Un respiro en la ciudad',
      },
      {
        file: '2 (1)',
        alt: 'Modelo de cuerpo entero con blusa de manga abullonada y pantalón palazzo negro',
        caption: 'Pantalón palazzo y blusa de manga abullonada',
        detailFocus: '50% 45%',
      },
      {
        file: '3 (1)',
        alt: 'Modelo con top blanco, falda negra con lazo y chaqueta rosa al hombro',
        caption: 'La chaqueta que se lleva cerca',
        detailFocus: '50% 35%',
      },
      {
        file: '4 (1)',
        alt: 'Retrato de la modelo con cabello rosado, anteojos y blusa rosa',
        caption: 'Calma en la mirada',
        detailFocus: '50% 30%',
      },
    ],
    // Detalles de sistema: van en el carrusel de la sección Sistemas modulares,
    // no en la galería. El orden es el de las posiciones 6-9 de la galería.
    systemsGallery: [
      {
        file: 'Compresión 2',
        alt: 'Correa ajustable beige con herraje regulador sobre maniquí negro',
        caption: 'Correa regulable del sistema de compresión',
      },
      {
        file: 'compresión 3',
        alt: 'Detalle de construcción con cinta beige sobre tejido rosa',
        caption: 'Costura y cinta de ajuste',
      },
      {
        file: 'compresión 4',
        alt: 'Botones imantados dorados sobre el tejido rosa de la prenda',
        caption: 'Botones imantados de apertura',
      },
      {
        file: 'Compartimiento 2',
        alt: 'Cierre imantado y cremallera dorada del pantalón en tejido negro',
        caption: 'Botón imantado y cremallera del pantalón',
      },
    ],
    // Sistemas modulares: una tarjeta por sistema, foto + copy en la página
    // de la colección. `description` es un array de párrafos.
    systems: [
      {
        title: 'Blusa con sistema de compresión oculto',
        file: 'compresión 1',
        alt: 'Top compresivo beige con presillas y ganchos sobre maniquí negro',
        description: [
          'Diseñada para acompañarte de manera discreta, nuestra blusa incorpora un sistema de compresión ajustable que, mediante la presión corporal, busca favorecer la sensación de calma frente a la inquietud y la sobreestimulación asociadas a la ansiedad.',
          'Sus presillas interiores y ganchos permiten integrar o desmontar el top compresivo según tus necesidades, adaptando la prenda a distintos momentos del día. Además, cuenta con botones imantados que facilitan su apertura y cierre, proporcionando una experiencia de uso más cómoda e intuitiva.',
        ],
      },
      {
        title: 'Pantalón con sobrefalda modular',
        file: 'Compartimiento',
        alt: 'Bolsillo cuadrado discreto sobre el tejido gris de la sobrefalda',
        description: [
          'Nuestro conjunto de pantalón palazzo y sobrefalda combina versatilidad, funcionalidad y acompañamiento sensorial. Su diseño permite incorporar compartimentos amplios y discretos, mientras que el botón imantado del pantalón facilita su uso cotidiano.',
          'La sobrefalda, ajustable, desmontable y reversible, cuenta con un bolsillo que puede utilizarse de manera visible u oculta, según tus preferencias. Sus compartimentos permiten llevar objetos de apego e incorporar bolsas de peso removibles en la sobrefalda, pensadas para favorecer la sensación de seguridad y confort durante momentos de ansiedad.',
        ],
      },
    ],
    details: [
      { label: 'Temporada', value: '2026' },
      { label: 'Estado', value: 'En preparación' },
    ],
    credits: [],
  },
];

export default collectionsData;
