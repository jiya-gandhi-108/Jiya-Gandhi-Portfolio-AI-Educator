# Jiya Gandhi: AI Trainer & Educator

Portfolio site for teaching AI. Same black + lime look and motion as the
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
| What I teach (tracks), session steps, teaching rules, ways to learn, training and awards | `src/data/teaching.js` |
| What each project teaches | `src/data/teaching.js` → `lessons` (keyed by project id) |
| Name, headline, email, phone, WhatsApp, Instagram, LinkedIn, GitHub | `src/lib/data.js` → `profile` |
| Journey (`teaches` = what that role brings to a lesson) | `src/lib/data.js` → `experience` |
| Skills | `src/lib/data.js` → `skillGroups` |
| The 5 projects (text, links, stack; `featured_order` sets the order) | `src/data/projects.json`, images in `public/projects/` |
| Courses, career roadmap, case study, problem questions | `src/data/teaching.js` → `courses`, `careers`, `myPath`, `caseStudy`, `problemQuestions` |
| The one-minute lesson (document, questions, search) | `src/lib/miniRag.js` |
| Portrait / CV | `public/assets/jiya-cutout.webp`, `public/Jiya_Gandhi_Resume.pdf` (source: `resume/resume.html`) |

Adding a project: add it to `projects.json` with `featured: true`, and add `lessons` and `solved` entries in `teaching.js`.

## Routes
`/` home · `/project/:id` · `/journey/:id`

Colours are CSS variables at the top of `src/index.css`.
