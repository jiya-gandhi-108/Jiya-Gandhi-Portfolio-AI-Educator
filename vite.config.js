import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Link previews need a full image address. Vercel sets this variable to the live domain.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL
const previewImage = () => ({
  name: 'preview-image',
  apply: 'build',
  transformIndexHtml: (html) => (domain ? html.replace('og:image" content="/', `og:image" content="https://${domain}/`) : html),
})

export default defineConfig({
  plugins: [react(), previewImage()],
})
