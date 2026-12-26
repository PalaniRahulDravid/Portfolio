import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, '.', 'VITE_SITE_URL')
  return {
    plugins: [
      react(),
      {
        name: 'portfolio-social-links',
        transformIndexHtml(html) {
          if (!VITE_SITE_URL) return html
          const url = new URL('/', VITE_SITE_URL)
          return html
            .replaceAll(
              'content="/portfolio-preview.jpg"',
              'content="' + new URL('portfolio-preview.jpg', url).href + '"',
            )
            .replace(
              '</head>',
              '<link rel="canonical" href="' +
                url.href +
                '"/>\n<meta property="og:url" content="' +
                url.href +
                '"/>\n</head>',
            )
        },
      },
    ],
  }
})
