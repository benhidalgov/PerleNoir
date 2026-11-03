import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = dirname(fileURLToPath(import.meta.url))

/**
 * URL pública del sitio, sin barra final. En Vercel la inyecta la plataforma;
 * en local se fuerza con VITE_SITE_URL.
 */
function resolveSiteUrl() {
  if (process.env.VITE_SITE_URL) return process.env.VITE_SITE_URL.replace(/\/+$/, '')
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return ''
}

/**
 * SEO: resuelve %SITE_URL% en index.html y emite sitemap.xml + robots.txt con
 * las rutas reales (portada + una por colección, leídas del manifiesto de
 * imágenes para no duplicar la lista de slugs).
 */
function seoPlugin() {
  return {
    name: 'perle-noire-seo',

    transformIndexHtml(html) {
      const site = resolveSiteUrl()
      let out = html.replaceAll('%SITE_URL%', site)
      if (!site) {
        // Sin dominio configurado no hay URL absoluta: estas dos no aportan
        out = out
          .replace(/^\s*<link rel="canonical".*$\n?/m, '')
          .replace(/^\s*<meta property="og:url".*$\n?/m, '')
      }
      return out
    },

    generateBundle() {
      const site = resolveSiteUrl()
      const manifest = JSON.parse(
        readFileSync(join(ROOT, 'src', 'data', 'images.manifest.json'), 'utf8')
      )
      const slugs = Object.keys(manifest.collections ?? {})

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: site
          ? `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`
          : 'User-agent: *\nAllow: /\n',
      })

      if (!site) {
        this.warn(
          'Sin VITE_SITE_URL ni VERCEL_PROJECT_PRODUCTION_URL: no se genera sitemap.xml porque necesita URLs absolutas.'
        )
        return
      }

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
