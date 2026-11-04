import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import collectionsData from './src/data/collections.data.js'

/**
 * Validates that every collection has a unique kebab-case slug.
 */
function validateCollections(collections) {
  if (!Array.isArray(collections) || collections.length === 0) {
    throw new Error('[perle-noire-seo] collectionsData must be a non-empty array')
  }

  const slugRegex = /^[a-z0-9-]+$/
  const seenSlugs = new Set()

  for (const collection of collections) {
    const slug = collection?.slug
    if (typeof slug !== 'string' || !slug.trim()) {
      throw new Error(`[perle-noire-seo] Collection is missing a valid slug: ${JSON.stringify(collection)}`)
    }
    if (!slugRegex.test(slug)) {
      throw new Error(
        `[perle-noire-seo] Invalid slug "${slug}". Slugs must be non-empty kebab-case strings matching /^[a-z0-9-]+$/`
      )
    }
    if (seenSlugs.has(slug)) {
      throw new Error(`[perle-noire-seo] Duplicate slug found: "${slug}"`)
    }
    seenSlugs.add(slug)
  }

  return collections
}

/**
 * Escapes characters for HTML attributes and content.
 */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * URL pública del sitio, sin barra final. Fija en el dominio canónico de
 * producción: en Vercel los env de la plataforma apuntan al dominio raíz
 * (perlenoire.cl, que redirige 308 a www) y el canonical saldría mal.
 * VITE_SITE_URL sirve para sobreescribir en local o en un preview.
 */
function resolveSiteUrl() {
  if (process.env.VITE_SITE_URL) return process.env.VITE_SITE_URL.replace(/\/+$/, '')
  return 'https://www.perlenoire.cl'
}

/**
 * Resolves the largest webp cover path for a collection using images.manifest.json.
 */
function resolveCoverPath(collection, manifest) {
  if (!manifest) return null
  const collectionAssets = manifest.collections?.[collection.slug]?.images
  const coverKey = collection.coverFile || (collection.images && collection.images[0]?.file)
  const asset = coverKey && collectionAssets ? collectionAssets[coverKey] : null
  if (asset?.webp?.length) {
    const largest = asset.webp[asset.webp.length - 1]
    return largest.src.startsWith('/') ? largest.src : `/${largest.src}`
  }
  return null
}

/**
 * Returns cover asset entry from manifest if available.
 */
function getCollectionCoverAsset(collection, manifest) {
  if (!manifest) return null
  const collectionAssets = manifest.collections?.[collection.slug]?.images
  const coverKey = collection.coverFile || (collection.images && collection.images[0]?.file)
  return coverKey && collectionAssets ? collectionAssets[coverKey] : null
}

/**
 * Injects collection-specific metadata into base index.html.
 */
function prerenderCollectionHtml(baseHtml, collection, site, manifest) {
  const title = `Perle Noire | ${collection.title}`
  const description = collection.subtitle
    ? `${collection.title} — ${collection.subtitle}`
    : collection.description
  const canonicalUrl = `${site}/coleccion/${collection.slug}`
  const coverPath = resolveCoverPath(collection, manifest)
  const imageUrl = `${site}${coverPath || '/og/perle-noire.jpg'}`
  const imageAlt = `Perle Noire — ${collection.title}`

  let html = baseHtml

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"/i,
    `<meta name="description" content="${escapeHtml(description)}"`
  )
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}"`
  )
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"/i,
    `<meta property="og:title" content="${escapeHtml(title)}"`
  )
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"/i,
    `<meta property="og:description" content="${escapeHtml(description)}"`
  )
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}"`
  )
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"/i,
    `<meta property="og:image" content="${escapeHtml(imageUrl)}"`
  )
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"/i,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}"`
  )

  const coverAsset = getCollectionCoverAsset(collection, manifest)
  if (coverAsset?.width && coverAsset?.height) {
    html = html.replace(
      /<meta\s+property="og:image:width"\s+content="[^"]*"/i,
      `<meta property="og:image:width" content="${coverAsset.width}"`
    )
    html = html.replace(
      /<meta\s+property="og:image:height"\s+content="[^"]*"/i,
      `<meta property="og:image:height" content="${coverAsset.height}"`
    )
    html = html.replace(
      /<meta\s+property="og:image:type"\s+content="[^"]*"/i,
      `<meta property="og:image:type" content="image/webp"`
    )
  }

  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"/i,
    `<meta name="twitter:title" content="${escapeHtml(title)}"`
  )
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"/i,
    `<meta name="twitter:description" content="${escapeHtml(description)}"`
  )
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"/i,
    `<meta name="twitter:image" content="${escapeHtml(imageUrl)}"`
  )

  return html
}

/**
 * SEO: resuelve %SITE_URL% en index.html, emite sitemap.xml + robots.txt y
 * prerenderiza rutas estáticas HTML para cada colección en dist/coleccion/${slug}/index.html.
 */
function seoPlugin() {
  let outDir = 'dist'
  let rootDir = process.cwd()

  return {
    name: 'perle-noire-seo',

    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir || 'dist')
      rootDir = config.root
    },

    buildStart() {
      validateCollections(collectionsData)
    },

    transformIndexHtml(html) {
      return html.replaceAll('%SITE_URL%', resolveSiteUrl())
    },

    generateBundle() {
      validateCollections(collectionsData)
      const site = resolveSiteUrl()
      const slugs = collectionsData.map((c) => c.slug)

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`,
      })

      const urls = [
        { path: '/', priority: '1.0' },
        ...slugs.map((slug) => ({ path: `/coleccion/${slug}`, priority: '0.8' })),
      ]

      const body = urls
        .map(
          ({ path, priority }) =>
            `  <url>\n    <loc>${site}${path}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
        )
        .join('\n')

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
      })
    },

    closeBundle() {
      validateCollections(collectionsData)
      const site = resolveSiteUrl()
      const indexPath = resolve(outDir, 'index.html')

      if (!existsSync(indexPath)) {
        return
      }

      const indexHtml = readFileSync(indexPath, 'utf-8')
      const manifestPath = resolve(rootDir, 'src/data/images.manifest.json')
      let manifest = null
      if (existsSync(manifestPath)) {
        try {
          manifest = JSON.parse(readFileSync(manifestPath, 'utf-8'))
        } catch (e) {
          console.warn('[perle-noire-seo] Could not parse images.manifest.json:', e.message)
        }
      }

      for (const collection of collectionsData) {
        const collectionHtml = prerenderCollectionHtml(indexHtml, collection, site, manifest)
        const targetDir = resolve(outDir, 'coleccion', collection.slug)
        const targetPath = resolve(targetDir, 'index.html')
        mkdirSync(targetDir, { recursive: true })
        writeFileSync(targetPath, collectionHtml, 'utf-8')
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPlugin()],
  build: {
    rollupOptions: {
      output: {
        // Separa las dependencias grandes para que el navegador las cachee
        // entre despliegues: el chunk de la app cambia con cada release.
        manualChunks(id) {
          if (id.includes('node_modules/framer-motion')) return 'vendor-motion';
          if (
            id.includes('node_modules/react-router') ||
            id.includes('node_modules/react-dom') ||
            id.includes('node_modules/react')
          ) {
            return 'vendor-react';
          }
          return undefined;
        },
      },
    },
  },
})
