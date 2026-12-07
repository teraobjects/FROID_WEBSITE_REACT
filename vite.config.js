import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { PAGES, SITE } from './src/seo.js'

// Social apps don't run scripts and search engines read the raw HTML first, so
// each page gets its own HTML file with its title, text and preview picture.
function pageFiles() {
  return {
    name: 'page-files',
    apply: 'build',
    closeBundle() {
      const base = readFileSync('dist/index.html', 'utf8')
      for (const [path, [title, text]] of Object.entries(PAGES)) {
        const image = path === '/webinar' ? 'webinar-poster.jpg' : 'share.png'
        const html = base
          .replace(/<title>.*<\/title>/, `<title>${title}</title>
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="TeraObjects" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${text}" />
    <meta property="og:image" content="${SITE}/media/${image}" />
    <meta name="twitter:card" content="summary_large_image" />`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${text}`)
        mkdirSync(`dist${path}`, { recursive: true })
        writeFileSync(`dist${path}/index.html`, html)
      }
      const urls = Object.keys(PAGES).map((path) => `  <url><loc>${SITE}${path}</loc></url>`).join('\n')
      writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageFiles()],
})
