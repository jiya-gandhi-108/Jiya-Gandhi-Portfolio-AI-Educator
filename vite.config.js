import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel sets this to the live domain, so link-preview images get a full address on any domain.
const SITE = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : ''

// Link previews (Instagram, WhatsApp) don't run JavaScript, so each guide gets its own copy of index.html
// with its own title, description and image. The app inside it is the same.
const GUIDES = [
  {
    path: 'posts/ai-applications',
    title: 'How to build better AI applications | Jiya Gandhi',
    desc: 'A plain-English guide to RAG, chunking, embeddings, retrieval, evaluation and launching an AI app, with starter code you can copy.',
    image: '/assets/ai-guide-cover.jpg',
  },
]

const guidePreviews = () => ({
  name: 'guide-previews',
  apply: 'build',
  closeBundle() {
    const base = readFileSync('dist/index.html', 'utf8').replace('content="/assets/', `content="${SITE}/assets/`)
    writeFileSync('dist/index.html', base)
    for (const { path, title, desc, image } of GUIDES) {
      const html = base
        .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
        .replace(/(<meta name="description" content=")[^"]*/, `$1${desc}`)
        .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
        .replace(/(<meta property="og:description" content=")[^"]*/, `$1${desc}`)
        .replace(/(<meta property="og:image" content=")[^"]*/, `$1${SITE}${image}`)
      mkdirSync(`dist/${path}`, { recursive: true })
      writeFileSync(`dist/${path}/index.html`, html)
    }
  },
})

export default defineConfig({
  plugins: [react(), guidePreviews()],
})
