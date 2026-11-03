/**
 * Image Optimization Script — Perle Noire
 *
 * Genera, por cada imagen de raw/collections/<slug>/, un juego de variantes
 * listas para `srcset` y escribe el manifiesto que consume src/data/collections.js.
 *
 *   - 3 anchos (640 / 1000 / 1400) en WebP y AVIF
 *   - 1 placeholder de 20 px ("tiny") en WebP, para el blur-up
 *
 * Los nombres de salida se limpian (sin espacios ni paréntesis) para que las
 * URLs entren sin problemas en un atributo srcset.
 *
 * Source: raw/collections/<slug>/        (no se sirve)
 * Output: public/collections/<slug>/optimized/
 * Manifest: src/data/images.manifest.json
 *
 * Run: node scripts/optimize-images.mjs
 */

import sharp from 'sharp';
import { readdir, mkdir, writeFile, stat, unlink } from 'fs/promises';
import { join, extname, basename } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = join(__dirname, '..');

const RAW_DIR = join(ROOT, 'raw', 'collections');
const RAW_ROOT = join(ROOT, 'raw');
const OUTPUT_DIR = join(ROOT, 'public', 'collections');
const MANIFEST_PATH = join(ROOT, 'src', 'data', 'images.manifest.json');

// Retrato de "Sobre mí": raw/sobre-mi.jpg (o .png), opcional
const PORTRAIT_NAME = 'sobre-mi';
const PORTRAIT_WIDTHS = [480, 720, 960];
const PORTRAIT_OUTPUT_DIR = join(ROOT, 'public', PORTRAIT_NAME, 'optimized');

// Ruta pública dentro de public/ (Vite sirve public/ en la raíz del sitio)
const publicPath = (slug, file) => `collections/${slug}/optimized/${file}`;
const portraitPath = (file) => `${PORTRAIT_NAME}/optimized/${file}`;

const WIDTHS = [640, 1000, 1400];
const TINY_WIDTH = 20;
const WEBP_QUALITY = 80;
const AVIF_QUALITY = 55;
const SOURCE_EXTENSIONS = ['.jpg', '.jpeg', '.png'];

// Vista previa al compartir (1200x630). JPEG a propósito: es el formato que
// aceptan todos los crawlers sociales. Se recorta con detección de atención.
const OG_IMAGE = {
  collection: 'umbral-de-lucidez',
  source: 'SESION-02-45',
  output: 'og/perle-noire.jpg',
  width: 1200,
  height: 630,
  quality: 82,
};

/** "SESION-02-22 (1)" -> "SESION-02-22-1" */
const toSlug = (name) =>
  name
    .replace(/[()[\]]/g, '')
    .replace(/[^A-Za-z0-9._-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-|-$/g, '');

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

/** Salta la codificación cuando la salida ya es más nueva que la entrada. */
async function isFresh(outputPath, inputPath) {
  try {
    const [out, input] = await Promise.all([stat(outputPath), stat(inputPath)]);
    return out.mtimeMs >= input.mtimeMs && out.size > 0;
  } catch {
    return false;
  }
}

async function encode(inputPath, outputPath, { width, format }) {
  if (await isFresh(outputPath, inputPath)) {
    const meta = await sharp(outputPath).metadata();
    return { width: meta.width, height: meta.height, skipped: true };
  }

  const pipeline = sharp(inputPath).rotate();
  if (width) pipeline.resize({ width, withoutEnlargement: true });

  const result =
    format === 'avif'
      ? await pipeline.avif({ quality: AVIF_QUALITY, effort: 4 }).toFile(outputPath)
      : await pipeline.webp({ quality: WEBP_QUALITY }).toFile(outputPath);

  return { width: result.width, height: result.height, skipped: false };
}

async function optimizeCollection(slug, avifEnabled) {
  const inputDir = join(RAW_DIR, slug);
  const outputDir = join(OUTPUT_DIR, slug, 'optimized');
  await mkdir(outputDir, { recursive: true });

  const files = (await readdir(inputDir)).filter((f) => {
    const ext = extname(f).toLowerCase();
    return SOURCE_EXTENSIONS.includes(ext) && !/-(thumb|tiny)\./.test(f);
  });

  const images = {};
  const kept = new Set();
  let totalBytes = 0;
  let totalAvif = 0;

  for (const file of files.sort()) {
    const inputPath = join(inputDir, file);
    const originalName = basename(file, extname(file));
    const name = toSlug(originalName);
    const source = await sharp(inputPath).metadata();
    // Con orientación EXIF 5-8 el ancho real es el alto de los metadatos
    const rotated = source.orientation >= 5 && source.orientation <= 8;
    const sourceWidth = (rotated ? source.height : source.width) ?? 0;

    const entry = { file: name, original: originalName, width: 0, height: 0, webp: [], avif: [], tiny: '' };

    for (const format of avifEnabled ? ['webp', 'avif'] : ['webp']) {
      for (const width of WIDTHS) {
        // Sin agrandar: si el original es más chico, esa variante no existe
        if (sourceWidth && width > sourceWidth) continue;
        const outName = `${name}-${width}.${format}`;
        const outPath = join(outputDir, outName);
        try {
          const info = await encode(inputPath, outPath, { width, format });
          kept.add(outName);
          entry[format].push({ w: info.width, src: publicPath(slug, outName) });
          totalBytes += (await stat(outPath)).size;
          if (info.width > entry.width) {
            entry.width = info.width;
            entry.height = info.height;
          }
        } catch (err) {
          console.error(`  FALLA ${outName}: ${err.message}`);
          if (format === 'avif') {
            avifEnabled = false;
            console.warn('  AVIF no disponible en este sharp: sigo solo con WebP');
          }
        }
      }
    }

    // Placeholder de 20 px para el blur-up
    const tinyName = `${name}-tiny.webp`;
    const tinyPath = join(outputDir, tinyName);
    await encode(inputPath, tinyPath, { width: TINY_WIDTH, format: 'webp' });
    kept.add(tinyName);
    entry.tiny = publicPath(slug, tinyName);

    images[originalName] = entry;
    totalAvif += entry.avif.length;
  }

  // Limpia salidas viejas (esquema -thumb, full sin sufijo, colecciones borradas)
  for (const stale of await readdir(outputDir)) {
    if (!kept.has(stale)) {
      await unlink(join(outputDir, stale));
      console.log(`  limpiado: ${stale}`);
    }
  }

  console.log(`  ${Object.keys(images).length} imágenes · ${kb(totalBytes)} · ${totalAvif} variantes AVIF`);
  return images;
}

async function findPortraitSource() {
  for (const ext of ['.jpg', '.jpeg', '.png', '.JPG', '.JPEG', '.PNG']) {
    const candidate = join(RAW_ROOT, `${PORTRAIT_NAME}${ext}`);
    try {
      await stat(candidate);
      return candidate;
    } catch {
      /* probamos la siguiente extensión */
    }
  }
  return null;
}

/**
 * Retrato de "Sobre mí". Es opcional: si no está el original, devuelve null y
 * la web sigue mostrando el placeholder.
 */
async function optimizePortrait(avifEnabled) {
  const input = await findPortraitSource();
  if (!input) return null;

  await mkdir(PORTRAIT_OUTPUT_DIR, { recursive: true });

  const source = await sharp(input).metadata();
  const rotated = source.orientation >= 5 && source.orientation <= 8;
  const sourceWidth = (rotated ? source.height : source.width) ?? 0;

  const entry = {
    file: PORTRAIT_NAME,
    original: basename(input),
    width: 0,
    height: 0,
    webp: [],
    avif: [],
    tiny: '',
  };
  const kept = new Set();

  for (const format of avifEnabled ? ['webp', 'avif'] : ['webp']) {
    for (const width of PORTRAIT_WIDTHS) {
      if (sourceWidth && width > sourceWidth) continue;
      const outName = `${PORTRAIT_NAME}-${width}.${format}`;
      const outPath = join(PORTRAIT_OUTPUT_DIR, outName);
      const info = await encode(input, outPath, { width, format });
      kept.add(outName);
      entry[format].push({ w: info.width, src: portraitPath(outName) });
      if (info.width > entry.width) {
        entry.width = info.width;
        entry.height = info.height;
      }
    }
  }

  const tinyName = `${PORTRAIT_NAME}-tiny.webp`;
  await encode(input, join(PORTRAIT_OUTPUT_DIR, tinyName), { width: TINY_WIDTH, format: 'webp' });
  kept.add(tinyName);
  entry.tiny = portraitPath(tinyName);

  for (const stale of await readdir(PORTRAIT_OUTPUT_DIR)) {
    if (!kept.has(stale)) {
      await unlink(join(PORTRAIT_OUTPUT_DIR, stale));
      console.log(`  limpiado: ${stale}`);
    }
  }

  console.log(
    `> retrato de "Sobre mí": ${basename(input)} · ${entry.webp.length} webp, ${entry.avif.length} avif`
  );
  return entry;
}

async function main() {
  console.log('Optimizando imágenes de colecciones...\n');

  let avifEnabled = true;
  const manifest = {};
  const collections = await readdir(RAW_DIR);

  for (const slug of collections) {
    const info = await stat(join(RAW_DIR, slug));
    if (!info.isDirectory()) continue;
    console.log(`> ${slug}`);
    manifest[slug] = { images: await optimizeCollection(slug, avifEnabled) };
    console.log('');
  }

  // Vista previa al compartir
  const ogOutput = join(ROOT, 'public', OG_IMAGE.output);
  await mkdir(dirname(ogOutput), { recursive: true });
  await sharp(join(RAW_DIR, OG_IMAGE.collection, `${OG_IMAGE.source}.jpg`))
    .rotate()
    .resize({
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
      fit: 'cover',
      position: 'attention',
    })
    .jpeg({ quality: OG_IMAGE.quality, mozjpeg: true })
    .toFile(ogOutput);
  console.log(`> vista previa social: public/${OG_IMAGE.output}`);
  console.log('');

  const portrait = await optimizePortrait(avifEnabled);
  if (!portrait) {
    console.log('> sin retrato de "Sobre mí": poné raw/sobre-mi.jpg y volvé a correr el script\n');
  }

  const manifestJson = {
    $comment:
      'Generado por scripts/optimize-images.mjs — no editar a mano. Rutas relativas a la raíz de public/.',
    collections: manifest,
    portrait,
  };
  await writeFile(MANIFEST_PATH, `${JSON.stringify(manifestJson, null, 2)}\n`, 'utf8');

  console.log('Listo.');
  console.log(`  Manifest: ${MANIFEST_PATH.replace(`${ROOT}\\`, '')}`);
  console.log('  Las rutas las consume src/data/collections.js automáticamente.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
