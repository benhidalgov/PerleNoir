# Perle Noire — Mejoras de Accesibilidad, SEO, Testing, Rendimiento y Sitemap

**Fecha:** 2026-11-04  
**Estado:** Aprobado  

---

## 1. Accesibilidad del Lightbox (`Lightbox.jsx`)

### Problema
- `dialogRef` está actualmente en `<m.figure>`, pero los botones de control (`.lightbox__close`, `.lightbox__nav`) son hijos directos del `<m.div className="lightbox">`. Como resultado, `dialogRef.current?.querySelectorAll('button')` no encuentra ningún botón y la trampa de foco no funciona.
- El contenido de fondo detrás del modal no está marcado como `inert`, permitiendo que el foco y lectores de pantalla salgan al documento de fondo.

### Diseño
1. **Contenedor del diálogo**: Mover `dialogRef` al `<m.div className="lightbox" role="dialog" aria-modal="true" ref={dialogRef}>`.
2. **Trampa de foco**: Al pulsar `Tab` / `Shift+Tab`:
   - Detectar todos los elementos interactivos (`button:not([disabled])`).
   - Si `Shift+Tab` en el primer botón (`close` o `prev`), mover el foco al último botón.
   - Si `Tab` en el último botón, mover el foco al primer botón.
3. **Fondo inerte**:
   - En `CollectionDetail.jsx`, envolver el contenido principal (`<Navbar />`, `<main>`, `<Footer />`) con un contenedor que recibe el atributo `inert={lightboxIndex !== null ? true : undefined}` (siguiendo el mismo patrón que ya usa `App.jsx` con los telones de entrada).
4. **Foco inicial y restitución**:
   - Al montar, enfocar el botón de cierre `closeRef.current?.focus()`.
   - Al desmontar, restituir el foco al elemento activo previo (`previouslyFocused.focus()`).

---

## 2. Menú Móvil Accesible (`Navbar.jsx`)

### Problema
- Al abrirse en vista móvil (`menuOpen = true`), el menú cubre toda la pantalla pero no gestiona el foco: no enfoca el primer enlace, no atrapa el foco del teclado y permite tabular hacia el contenido detrás.
- Al cerrarse con clic o selección de enlace, no siempre devuelve el foco al botón de hamburguesa.

### Diseño
1. **Foco inicial y retorno**:
   - Al abrirse (`menuOpen` pasa a `true`), enfocar automáticamente el primer enlace del menú (`navLinks[0]`).
   - Al cerrarse (sea por `Escape`, clic en un enlace o clic en el botón toggle), devolver el foco a `toggleRef.current`.
2. **Trampa de foco**:
   - Durante `menuOpen = true`, un listener de `keydown` intercepta `Tab` / `Shift+Tab` para ciclar únicamente entre el botón toggle y los enlaces móviles dentro de `#navbar-mobile-menu`.
3. **Aislamiento**:
   - Bloquear el scroll de la página (`document.body.style.overflow = 'hidden'`) mientras el menú esté abierto y restaurarlo al cerrar.
   - Marcar el contenedor `#contenido` (o hermanos del navbar) con `inert` o aislar el foco para evitar que se interactúe con el fondo.
   - Añadir `aria-hidden={!menuOpen}` en el menú móvil para que no sea anunciado cuando esté cerrado.

---

## 3. SEO de Páginas de Colección (`meta.js`, `vite.config.js`)

### Problema
- Los crawlers sociales (WhatsApp, Twitter/X, Facebook, LinkedIn) no ejecutan JS al generar vistas previas de enlaces. Al compartir `/coleccion/amuleto`, leen el HTML estático de `index.html` que contiene los metadatos y canonical de la portada.
- `usePageMeta` en el cliente solo altera `document.title` y `meta[name="description"]`, dejando desactualizados los tags Open Graph, Twitter y Canonical al navegar.

### Diseño
1. **Actualización dinámica en cliente (`src/lib/meta.js`)**:
   - Ampliar `usePageMeta(options)` para actualizar:
     - `document.title`
     - `meta[name="description"]`
     - `link[rel="canonical"]`
     - `meta[property="og:title"]`, `meta[property="og:description"]`, `meta[property="og:url"]`, `meta[property="og:image"]`
     - `meta[name="twitter:title"]`, `meta[name="twitter:description"]`, `meta[name="twitter:image"]`
2. **Generación estática en build (`vite.config.js`)**:
   - Durante el hook `generateBundle` de Vite, iterar por cada colección definida en los datos compartidos.
   - Clonar el `index.html` transformado y reemplazar los tags de SEO con la información específica de la colección (título, descripción/subtítulo, imagen de portada y URL canónica `/coleccion/${slug}`).
   - Emitir los archivos estáticos en `dist/coleccion/${slug}/index.html`.
   - Así, cualquier hosting estático sirve el HTML con los metadatos correctos sin necesidad de SSR dinámico.

---

## 4. Pruebas Automáticas (`Playwright`)

### Problema
- Ausencia de tests automatizados para validar navegación, estados modales, trampa de foco y comportamiento con `prefers-reduced-motion`.

### Diseño
1. **Infraestructura**:
   - Instalar `@playwright/test` como dependencia de desarrollo.
   - Crear `playwright.config.js` configurando el servidor `npm run preview` en `http://localhost:4173`.
   - Script `"test:e2e": "playwright test"` en `package.json`.
2. **Casos de prueba (`tests/e2e/smoke.spec.js`)**:
   - **Rutas**: Verificar carga y título de `/`, `/coleccion/umbral-de-lucidez`, `/coleccion/amuleto` y ruta 404 (`/ruta-inexistente`).
   - **Navegación Hash**: Verificar que al hacer clic en enlaces como `#colecciones` o `#sobre-mi` la página se desplace a la sección adecuada.
   - **Menú Móvil**: En viewport móvil, abrir el menú, verificar foco en primer enlace, verificar trampa de foco (`Tab`/`Shift+Tab`), cerrar con `Escape` y verificar retorno de foco.
   - **Lightbox**: En `/coleccion/umbral-de-lucidez`, hacer clic en una imagen, comprobar que se abre el modal, verificar que el foco se atrapa entre botones de navegación/cierre, navegar con flechas, cerrar y comprobar restitución de foco a la miniatura.
   - **Reduced Motion**: En contexto con `reducedMotion: 'reduce'`, verificar que `Entrance` no bloquee ni ejecute animaciones prolongadas.

---

## 5. Rendimiento y Optimización de Carga

### Problema
- Bundle inicial de 357 kB (113 kB gzip). Componentes de gran peso decorativo o puramente animados (`Entrance` con SVG complejos, `AmuletoIntro`, `CustomCursor`) se importan estáticamente en la raíz.
- En móvil (`pointer: coarse`), `CustomCursor` ni siquiera se muestra, pero su código y hooks de `framer-motion` se descargan.

### Diseño
1. **Carga diferida (`React.lazy`)**:
   - En `App.jsx`, cargar `Entrance` y `AmuletoIntro` dinámicamente con `lazy(() => import(...))`.
   - Cargar `CustomCursor` de forma diferida o solo instanciarlo dinámicamente si no es un dispositivo táctil y no tiene reduced motion.
2. **División de chunks en Vite (`vite.config.js`)**:
   - Configurar `build.rollupOptions.output.manualChunks`:
     - `vendor-react`: `react`, `react-dom`, `react-router-dom`
     - `vendor-motion`: `framer-motion`
   - Esto permite que el navegador almacene en caché las librerías independientes y reduce el tamaño del bundle de la aplicación.

---

## 6. Robustez del Sitemap y Datos Estructurados

### Problema
- `vite.config.js` lee `src/data/collections.js` como texto plano y extrae los slugs con una expresión regular `regex`. Es frágil ante cambios de comillas, formateadores o refactorizaciones.

### Diseño
1. **Fuente de verdad única (`src/data/collections.data.js`)**:
   - Extraer la lista pura de colecciones (slug, título, subtítulo, descripción, tag, año, imágenes, etc.) a `src/data/collections.data.js` como exportación de módulo estándar.
   - `src/data/collections.js` importa estos datos y les asocia las imágenes del manifiesto.
   - `vite.config.js` importa directamente `collections` desde `collections.data.js` en Node.
2. **Validación en Build**:
   - En `vite.config.js`, validar que cada colección tenga un `slug` no vacío, en formato url-friendly (`^[a-z0-9-]+$`), y que no existan duplicados.
   - Si la validación falla, lanzar un error explícito interrumpiendo el build (`throw new Error(...)`).
