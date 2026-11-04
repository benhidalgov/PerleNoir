import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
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
 * SEO: resuelve %SITE_URL% en index.html y emite sitemap.xml + robots.txt con
 * las rutas reales (portada + una por colección, leídas de collections.data.js).
 */
function seoPlugin() {
  return {
    name: 'perle-noire-seo',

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
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPlugin()],
})
