# Pendientes — Perle Noire

Actualizado: 04-11-2026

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

- **Copy final de Amuleto**: descripción, subtítulo, tag y año (ahora es texto
  provisorio "Colección en preparación").
- **Imágenes**: dropear originales en `raw/collections/amuleto/`, correr
  `node scripts/optimize-images.mjs`, completar `coverFile` e `images` en
  `src/data/collections.js`.
- **Créditos**: agregar cuando existan (`credits: []` oculta la sección).
- **Decisión de diseño posterior** (el usuario dijo "indagaremos en diseño"):
  tipografía/tratamiento propio de Amuleto si se quiere ir más allá del tema
  de color.

## Infra / repo

- Trabajo sin commit (repo con muchos cambios sin staging).
- Preview: `npx.cmd vite preview --port 4173` (detenido; relanzar para revisar).
- Capturas: `%TEMP%\opencode\pn\` — para saltar la intro usar
  `--force-prefers-reduced-motion` (la intro se salta con reduced-motion).
