# Jiya Gandhi: AI Trainer & Educator

Portfolio site for teaching AI. Same black + lime look, motion and projects as the
[original portfolio](https://jiya-gandhi-portfolio.vercel.app/), rebuilt around teaching.
**Vite + React + Tailwind + framer-motion**. Fully static: no database, no environment variables.

## Run it
```bash
npm install
npm run dev       # http://localhost:5173
npm run build && npm run preview
```
Deploy: import the repo in Vercel and keep the defaults (it detects Vite).

## Editing content

| What | Where |
| --- | --- |
| What I teach (tracks), session steps, teaching rules, ways to learn, free guides, training and awards | `src/data/teaching.js` |
| What each project teaches | `src/data/teaching.js` → `lessons` (keyed by project id) |
| Name, headline, email, phone, WhatsApp, Instagram, LinkedIn, GitHub | `src/lib/data.js` → `profile` |
| Journey (`teaches` = what that role brings to a lesson) | `src/lib/data.js` → `experience` |
| Skills | `src/lib/data.js` → `skillGroups` |
| Projects (text, links, stack) | `src/data/projects.json`, images in `public/projects/` |
| Which projects show in which section | `src/lib/data.js` → `chatbotProjects`, `explorationProjects`, `worldProjects`, `allProjectsOrder` |
| The one-minute lesson (document, questions, search) | `src/lib/miniRag.js` |
| Learning route map | `STOPS` in `src/components/WorkRoute.jsx` |
| Portrait / CV | `public/assets/jiya-cutout.webp`, `public/Jiya_Gandhi_Resume.pdf` |

Adding a project: add it to `projects.json`, add its id to `allProjectsOrder`, and add a `lessons` entry.
`featured: true` plus `featured_order` puts it in "Projects I teach from".

## Routes
`/` home · `/project/:id` · `/journey/:id` · `/posts/ai-applications` free AI guide (short link `/ai-guide`)

Colours are CSS variables at the top of `src/index.css`.
