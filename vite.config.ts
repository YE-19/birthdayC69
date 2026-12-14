import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

const siteOrigin =
  process.env.VITE_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : '')

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'og-image-absolute-url',
      transformIndexHtml(html) {
        if (!siteOrigin) return html
        const origin = siteOrigin.replace(/\/+$/, '')
        return html
          .replace(/content="\/images\/pic6\.jpg"/g, `content="${origin}/images/pic6.jpg"`)
          .replace(/<meta property="og:title"/, `<meta property="og:url" content="${origin}" />\n    <meta property="og:title"`)
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
