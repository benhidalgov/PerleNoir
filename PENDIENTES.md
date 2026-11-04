# Pendientes — Perle Noire

Actualizado: 04-11-2026 (cursor Pan Chang + título desenfocado)

## Colección Amuleto — hecho

- Entrada `slug: 'amuleto'` en `src/data/collections.js` con `theme: 'amuleto'`,
  copy provisorio, `images: []` y guard en `resolve()` para `file` vacío.
- Modifier class `collection-detail--${collection.theme}` en `CollectionDetail.jsx`.
- Bloque de variables TCX en `CollectionDetail.css` (solo scope Amuleto):
  - 19-0303 Jet Black `#2D2C2F`
  - 19-3316 Plum Perfect `#473442`
  - 15-3817 Lavender `#AFA4CE`
  - 13-1520 Rose Quartz `#F7CAC9`
  - 11-0601 Bright White `#F4F5F0`
- Niebla `amuleto-fog` 24s en `::after` del hero + glow en el título (único motion,
  respeta `prefers-reduced-motion`).
- Modo light propio (isla pastel) con override del hero de la plantilla.
- Tarjeta del home: `project-card__image--amuleto` en `Projects.jsx` / `Projects.css`.
- Build OK (`npx.cmd vite build`).

## Verificado con capturas (04-11-2026)

Todo revisado por CDP (sin dependencias), oscuro y claro:

- `/coleccion/amuleto` dark: hero con niebla plum/lavender, glow del título,
  descripción, detalles y galería "Próximamente" — OK.
- `/coleccion/amuleto` light: isla pastel (hero radial white→rose→lavender) — OK.
- Home dark: tarjeta Amuleto con gradiente Jet Black + niebla — OK.
- Home light: **corregido hoy** — la tarjeta usaba el gradiente oscuro y se veía
  como mancha sobre el marfil; ahora tiene override pastel
  (`[data-theme='light'] .project-card__image--amuleto` en `Projects.css`).
- Build OK después del fix.

### Herramienta de capturas (se puede reusar)

- `npx.cmd vite preview --port 4173` + Edge headless con
  `--remote-debugging-port=9222 --force-prefers-reduced-motion` (salta la intro).
- Scripts CDP sin dependencias en `%TEMP%\opencode\pn\`:
  `capture.mjs <url> <out.png> <scrollY>` (dark), `light.mjs` (fuerza light).
- Ojo: el `--screenshot` de Edge NO dispara el `whileInView` de framer
  (todo queda en `opacity: 0`); por eso se usa CDP con scroll + espera.

## Pendientes de producto

- **Copy final de Amuleto**: **decidido 04-11: se mantiene el provisorio**
  hasta que haya imágenes.
- **Imágenes**: **confirmado 04-11: todavía no hay fotos**. Cuando existan:
  dropear originales en `raw/collections/amuleto/`, correr
  `node scripts/optimize-images.mjs`, completar `coverFile` e `images` en
  `src/data/collections.js`.
- **Créditos**: agregar cuando existan (`credits: []` oculta la sección).
- **Tipografía propia de Amuleto**: **hecho 04-11** — título en inscripción
  versalitas (`AMULETO`, `text-transform: uppercase`, `letter-spacing: 0.22em`
  + `text-indent` compensatorio), glow conservado, verificado dark/light/mobile
  (commit `fae0e57`).
- **Fuentes de Amuleto**: **hecho 04-11** — Belleza (títulos) + Montserrat
  (cuerpo), self-hosted en `src/assets/fonts/` como el resto. Override de
  `--font-heading`/`--font-body` + `font-family` en el scope
  `collection-detail--amuleto` (commit `7f8bd11`). Navbar/footer/home siguen
  en Bilment/Inter.
- Título desenfocado: **hecho 04-11** — `amuleto-focus` (blur 10px → 0, 1.4s,
  delay 0.2s junto al animate de framer); reduced-motion lo aplana a nítido.
- Cursor nudo Pan Chang: **hecho 04-11** — `CustomCursor.jsx` detecta
  `pathname === '/coleccion/amuleto'` y dibuja el nudo (tejido over/under +
  lazos + tassel que se balancea en hover) en vez del corazón victoriano;
  modifier `.victorian-heart--amuleto` en `CustomCursor.css` con Lavender/
  Rose Quartz (variantes light oscurecidas para contrastar sobre pastel).
  Misma ancla de clic (20,36), mismo scale 1.15, mismas protecciones
  (touch/reduced-motion). Verificado CDP: home/umbral = corazón, amuleto =
  nudo, reduce = sin cursor (commit `e7d286c`).

## Infra / repo

- Repo al día (último commit `e7d286c`).
- Preview: `npx.cmd vite preview --port 4173` (detenido; relanzar para revisar).
- Capturas: `%TEMP%\opencode\pn\` — para saltar la intro usar
  `--force-prefers-reduced-motion` (la intro se salta con reduced-motion).
