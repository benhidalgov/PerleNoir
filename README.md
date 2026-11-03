# Perle Noire — Portafolio de Diseño de Vestuario

Sitio web de portafolio para **Perle Noire**, una marca de diseño de vestuario. Construido con React + Vite y animaciones con Framer Motion.

![Perle Noire](public/logo-icon.png)

## Características

- Diseño elegante con paleta burgundy, off-white y negro
- Tipografía Bilment (fuente custom)
- Animaciones fluidas con Framer Motion (scroll reveal, hover effects)
- Diseño responsive (mobile-first)
- Vite para desarrollo rápido y builds optimizados
- Doble tema: Umbral (oscuro) y Vigilia (claro)
- Accesibilidad: foco visible por teclado y soporte `prefers-reduced-motion`

## Tech Stack

| Tecnología | Uso |
|------------|-----|
| React 19 | UI / Componentes |
| Vite 8 | Build tool / Dev server |
| Framer Motion | Animaciones |
| Vanilla CSS | Estilos (CSS custom properties) |
| Vercel | Hosting |

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/benhidalgov/PerleNoir.git
cd PerleNoir

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El sitio estará disponible en `http://localhost:5173/`

## Estructura del Proyecto

```
src/
├── assets/
│   └── fonts/           # Bilment Regular + Italic (.otf)
├── components/
│   ├── Navbar.jsx       # Navegación sticky con menú mobile
│   ├── Hero.jsx         # Hero full-screen con logo animado
│   ├── Projects.jsx     # Galería de colecciones
│   ├── About.jsx        # Sección "Sobre Mí"
│   ├── Contact.jsx      # Información de contacto
│   └── Footer.jsx       # Footer con brand y redes
├── pages/               # HomePage, CollectionDetail y NotFound (404)
├── data/collections.js  # Datos de colecciones
├── lib/                 # motion.js (presets) y constants.js
├── App.jsx              # Componente principal
└── index.css            # Design system y estilos globales
```

## Paleta de Colores

Los colores viven como CSS custom properties en `src/index.css` (`:root`). **Son la única fuente de verdad**: usa siempre las variables, nunca hardcodear hex.

### Paleta principal (mantener)

| Variable | Hex | Uso |
|----------|-----|-----|
| `--color-burgundy` | `#2A0D10` | Color primario / acentos |
| `--color-offwhite` | `#F7F5F6` | Textos claros |
| `--color-black` | `#150B0E` | Fondo base |
| `--color-burgundy-light` | `#3d1a1e` | Superficies elevadas |
| `--color-burgundy-dark` | `#1a0709` | Sombras / degradados |
| `--color-gold` | `#c9a96e` | Detalles decorativos |
| `--color-gold-light` | `#d4bc8e` | Subtextos / brillos |
| `--color-red` | `#8B1E1E` | Acento rojo (enlace/cta) |
| `--color-red-warm` | `#a52a2a` | Hover rojo |
| `--color-red-dark` | `#6b1515` | Bordes / degradados |

### RGB triplets

Cada color tiene su equivalente RGB (`--color-red-rgb`, etc.) para componer con alpha:
`rgba(var(--color-red-rgb), 0.4)`. Si agregas un color, agrega también su triplet.

### Rojo para texto

`--color-red` (`#8B1E1E`) da **2,12:1** sobre el fondo oscuro: sirve para bordes, fondos y ornamentos, **nunca para texto**. Para texto está `--color-red-text` (`#d95f5f` en Umbral, `#8B1E1E` en Vigilia, donde sobre marfil ya da 8,6:1). Medición en `_verificacion/contrast.mjs` (fuera del repo).

### Tema claro (Vigilia)

El modo claro se aplica mediante el atributo `data-theme="light"` y **sobrescribe** solo un subconjunto de variables (ver bloque `[data-theme="light"]` en `index.css`). No redefinas colores en componentes individuales.

## Convenciones de Diseño

### Sin emojis

No usar emojis en el código ni en la interfaz. Los iconos se implementan como **SVG inline** con `stroke="currentColor"` (estilo Feather/Lucide), como `InstagramIcon`, `MailIcon` y `MapPinIcon` en `Contact.jsx`.

- Excepción: `✦` (U+2726, "black four-pointed star") es un **ornamento tipográfico de marca**, no un emoji. Se usa como motivo decorativo en el amuleto de la entrada (`Entrance`) y el lazo de la cenefa (`LaceDivider`), incluyendo `content: '✦'` en CSS. Conservarlo como parte de la identidad visual.

### Tipografía

- Encabezados: `--font-heading` (`Bilment`, fallback Georgia/serif)
- Cuerpo: `--font-body` (`Inter`, cargada una sola vez desde `index.html`)

### Espaciado y layout

- Contenedores: `max-width: var(--max-width)` (1200px) con `.section__container`
- Espaciado: variables `--space-xs` a `--space-2xl`
- Animaciones: curvas `--ease-out` / `--ease-in-out` y duraciones `--transition-fast/normal/slow`

### Animaciones

- Framer Motion se carga con `LazyMotion features={domAnimation}` y componentes `m.*` (config en `src/main.jsx`).
- Reutiliza `EASE` y `stagger()` de `src/lib/motion.js`; no hardcodees `ease: [0.16, 1, 0.3, 1]`.
- Respeta `prefers-reduced-motion`: `MotionConfig reducedMotion="user"` + media query en `index.css`.

### Navegación y scroll

- `ScrollManager` (`src/App.jsx`) resuelve el scroll en cada navegación: si la URL trae `#hash` salta a esa sección, si no vuelve arriba. El salto es **instantáneo** a propósito.
- Por eso `html` ya **no** lleva `scroll-behavior: smooth`: animaría cada cambio de ruta. El scroll suave se pide por llamada con `scrollIntoView({ behavior: 'smooth' })`.
- Los enlaces a secciones del home usan `to="/#seccion"` y funcionan desde cualquier página (no usar `setTimeout` para esperar el render).
- Cualquier URL desconocida cae en la ruta `*` → `src/pages/NotFound.jsx`.

### Pantalla de entrada (Entrance)

- Se muestra **una vez por sesión** (`sessionStorage`, ver `ENTRANCE_STORAGE_KEY`) y nunca si el usuario tiene `prefers-reduced-motion: reduce`.
- El sitio se renderiza **por debajo desde el primer frame**: la entrada es un overlay, no un bloqueo. Si volvés a condicionar las rutas a `showEntrance`, el LCP de la primera visita se va a ~5 s otra vez.
- La duración vive en `ENTRANCE_DURATION_MS` (`src/lib/constants.js`) y está medida: cada ms se suma al LCP de la primera visita, porque el telón ocluye el hero. Con 1.800 ms + 450 ms de salida el LCP queda en ~0,2 s; con los 4.200 ms originales era 5,4 s.
- El hero no repite la presentación cuando la entrada ya la hizo (`useEntranceShowcased` + `initial={false}`): aparece compuesto al levantar el telón.
- Referencia medida (Edge headless + CDP, en local): primera visita FCP 168 ms / LCP 168 ms; sesión repetida LCP 1.168 ms.

### Accesibilidad

- Foco de teclado con `:focus-visible` (anillo rojo de la paleta).
- Elementos interactivos con `aria-label` descriptivos, en español.
- Constantes compartidas (p. ej. `INSTAGRAM_URL`) en `src/lib/constants.js`.
- **Cursor propio**: solo se monta con puntero fino y sin `prefers-reduced-motion`. El cursor nativo se oculta con la clase `has-custom-cursor` en `<html>`, así que si el JS falla el usuario conserva el suyo.
- **Skip link** ("Saltar al contenido") como primer elemento enfocable; cada página expone `#contenido`.
- Mientras la pantalla de entrada está arriba, el contenido de abajo queda `inert`: el foco y los lectores de pantalla no entran en lo que no se ve.
- **Menú móvil**: `aria-expanded`, `aria-label` dinámico y cierre con `Escape` devolviendo el foco al botón.
- **Galería**: `<figure>`/`<figcaption>`; en pantallas táctiles el caption se muestra siempre (ahí no hay hover).
- **Error boundary** (`src/components/ErrorBoundary.jsx`): un error de render o de carga de chunk muestra una pantalla de marca con botón de recarga, en vez de dejar la página en blanco.

## Build para Producción

```bash
npm run build
```

Los archivos optimizados se generan en la carpeta `dist/`.

## Deploy en Vercel

El sitio es una SPA con React Router: `/coleccion/umbral-de-lucidez` no existe como archivo, así que **sin un rewrite un refresh en esa URL devuelve 404**. `vercel.json` en la raíz lo resuelve enviando todo a `index.html` (los archivos estáticos se siguen sirviendo porque Vercel revisa el filesystem antes de aplicar rewrites). No borrar ese archivo; si se cambia de hosting, replicar el fallback SPA.

## SEO

- `index.html` trae las etiquetas `og:`/`twitter:` con el marcador `%SITE_URL%`, que resuelve el plugin `perle-noire-seo` de `vite.config.js`: en Vercel usa `VERCEL_PROJECT_PRODUCTION_URL` y en local `VITE_SITE_URL` (`VITE_SITE_URL=https://midominio.cl npm run build`). Sin ninguno, el canonical y `og:url` se eliminan y el `og:image` queda relativo.
- El mismo plugin emite `robots.txt` y `sitemap.xml` con las rutas reales (portada + una por colección, leídas de `images.manifest.json`).
- Título y descripción por ruta: `usePageMeta` en `src/lib/meta.js` (Google ejecuta el JS; los crawlers sociales usan las etiquetas estáticas de `index.html`).

## Optimización de imágenes

```bash
node scripts/optimize-images.mjs
```

Genera, por cada original en `raw/collections/<slug>/`:

- **3 anchos** (640 / 1000 / 1400) en **WebP y AVIF**, que el navegador elige con `srcSet`/`sizes` según el ancho y la densidad de pantalla.
- Un placeholder `-tiny` de 20 px para el blur-up.
- La vista previa social `public/og/perle-noire.jpg` (1200x630, JPEG).
- El manifiesto `src/data/images.manifest.json` con rutas y dimensiones reales.

`src/data/collections.js` cruza ese manifiesto con los textos (título, alt, caption): **las rutas no se escriben a mano**. Los nombres de salida se limpian (sin espacios ni paréntesis) para que entren sin problemas en un `srcSet`. El script salta lo que ya está generado y borra salidas viejas.

### Retrato de "Sobre mí"

Es opcional: si dejás `raw/sobre-mi.jpg` (o `.png`) y corrés el script, genera sus variantes (480 / 720 / 960 en WebP y AVIF) y la sección "Sobre Mí" las usa sola. Sin ese archivo, `getPortrait()` devuelve `null` y queda el placeholder con el icono.

## Contenido de una colección

- **Galería con visor**: cada foto abre un lightbox (`src/components/Lightbox.jsx`) con `←` / `→` para navegar, `Esc` para cerrar, foco atrapado y scroll del fondo bloqueado; al cerrar el foco vuelve a la foto.
- **Créditos**: `credits` en `src/data/collections.js`, array de `{ label, value }`. Con el array vacío no se renderiza la sección.
- **Portada y metadatos**: `coverFile` (nombre del original sin extensión), `tag`, `subtitle` y `details`.

## CI

`.github/workflows/ci.yml` corre `npm ci`, `npm run lint` y `npm run build` en cada push a `main`/`master` y en cada pull request.

## Licencia

© 2026 Perle Noire. Todos los derechos reservados.
