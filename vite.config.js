import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// WhatsApp and social apps don't run scripts, so the webinar link gets its own
// HTML file with the right title, text and picture for the preview.
function webinarPreview() {
  const title = 'Your business is making money. But how much is it silently losing?'
  const text = 'Live webinar with Dr. Hema Kumar. Tuesday, 22 December 2026, 4:00 PM IST, 30 minutes.'
  return {
    name: 'webinar-preview',
    apply: 'build',
    closeBundle() {
      const html = readFileSync('dist/index.html', 'utf8')
        .replace(/<title>.*<\/title>/, `<title>${title}</title>
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://teraobjects.com/webinar/" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${text}" />
    <meta property="og:image" content="https://teraobjects.com/media/webinar-poster.jpg" />
    <meta property="og:image:width" content="1199" />
    <meta property="og:image:height" content="1312" />
    <meta name="twitter:card" content="summary_large_image" />`)
        .replace(/(<meta name="description" content=")[^"]*/, `$1${text}`)
      mkdirSync('dist/webinar', { recursive: true })
      writeFileSync('dist/webinar/index.html', html)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), webinarPreview()],
})
