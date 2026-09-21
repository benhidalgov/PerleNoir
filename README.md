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
├── pages/               # HomePage y CollectionDetail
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

### Accesibilidad

- Foco de teclado con `:focus-visible` (anillo rojo de la paleta).
- Elementos interactivos con `aria-label` descriptivos.
- Constantes compartidas (p. ej. `INSTAGRAM_URL`) en `src/lib/constants.js`.

## Build para Producción

```bash
npm run build
```

Los archivos optimizados se generan en la carpeta `dist/`.

## Optimización de imágenes

```bash
node scripts/optimize-images.mjs
```

Genera versiones `-thumb` y `-tiny` en WebP dentro de cada colección en `public/collections/`.

## Licencia

© 2026 Perle Noire. Todos los derechos reservados.
