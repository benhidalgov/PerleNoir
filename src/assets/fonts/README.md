
# Fonts

Fuentes de la marca (Bilment):

- `Bilment-Regular.woff2` y `Bilment-Italic.woff2` — las que se sirven, referenciadas en `@font-face` en `src/index.css`.
- `Bilment-Regular.otf` y `Bilment-Italic.otf` — originales (no se sirven; solo para regenerar el WOFF2).

Para regenerar el WOFF2 desde el OTF: instalar `fonttools` + `brotli` y usar `fontTools.ttLib.TTFont` con `flavor = "woff2"`.
