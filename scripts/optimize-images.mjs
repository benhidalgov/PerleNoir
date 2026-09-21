/**
 * Image Optimization Script — Perle Noire
 *
 * Resizes all collection images to web-friendly sizes:
 * - Full: max 1400px wide (gallery)
 * - Thumb: max 800px wide (cards/cover)
 * - Tiny: 20px wide (blur placeholder)
 *
 * Source images live in raw/collections/<slug>/ (not served).
 * Output goes to public/collections/<slug>/optimized/ (served).
 *
 * Run: node scripts/optimize-images.mjs
 */

import sharp from 'sharp';
import { readdir, mkdir } from 'fs/promises';
import { join, extname, basename } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = join(__dirname, '..');

const RAW_DIR = join(ROOT, 'raw', 'collections');
const OUTPUT_DIR = join(ROOT, 'public', 'collections');
const QUALITY = 80;

const SIZES = [
  { suffix: '', maxWidth: 1400 },     // full size for gallery
  { suffix: '-thumb', maxWidth: 800 }, // thumbnails for cards
  { suffix: '-tiny', maxWidth: 20 },   // blur placeholder
];

async function optimizeCollection(collectionName) {
  const inputDir = join(RAW_DIR, collectionName);
  const outputDir = join(OUTPUT_DIR, collectionName, 'optimized');

  const files = await readdir(inputDir);
  const images = files.filter((f) => {
    const ext = extname(f).toLowerCase();
    return ['.jpg', '.jpeg', '.png'].includes(ext) &&
      !f.includes('-thumb') && !f.includes('-tiny') && !f.includes('-optimized');
  });

  await mkdir(outputDir, { recursive: true });

  for (const image of images) {
    const inputPath = join(inputDir, image);
    const name = basename(image, extname(image));

    for (const size of SIZES) {
      const outputName = `${name}${size.suffix}.webp`;
      const outputPath = join(outputDir, outputName);

      try {
        await sharp(inputPath)
          .resize({ width: size.maxWidth, withoutEnlargement: true })
          .webp({ quality: QUALITY })
          .toFile(outputPath);

        const stats = await sharp(outputPath).metadata();
        console.log(`  OK ${outputName} (${stats.width}x${stats.height})`);
      } catch (err) {
        console.error(`  FAIL ${outputName}: ${err.message}`);
      }
    }
  }
}

async function main() {
  console.log('Optimizing collection images...\n');

  const collections = await readdir(RAW_DIR);

  for (const collection of collections) {
    console.log(`> ${collection}`);
    await optimizeCollection(collection);
    console.log('');
  }

  console.log('Done! Optimized images are in public/collections/<slug>/optimized/.');
  console.log('   Update collections.js to use the new paths.');
}

main().catch(console.error);
