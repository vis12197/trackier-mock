# Trackier: mock website rebuild

A from-scratch rebuild of trackier.com, done as a job assignment for **Web Developer (Marketing Technology & Integrations)**.
It is a mock and is **not affiliated with Trackier or CloudStuff Technology Pvt Ltd**. Figures, endpoints and sample data are illustrative.

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # type-check + production build to dist/
```
Static SPA. Netlify (`public/_redirects`) and Vercel (`vercel.json`) rewrites are included.

## Stack
- Vite, React 19, TypeScript, Tailwind CSS v4
- **three.js + @react-three/fiber + postprocessing:** the WebGL hero
- **GSAP ScrollTrigger + Lenis:** smooth scroll and the pinned horizontal module tour
- **framer-motion:** headline reveals, scroll-scrubbed manifesto, dashboard tilt

## Highlights
- **"Attribution Core" hero** (`src/components/three/AttributionCore.tsx`)
  - 14,000 GPU particles stream from 7 partner sources into a glowing attribution core, in one draw call with a custom shader.
  - About 12% are grey bots that bounce off a glass fraud shield.
  - It reacts to the mouse and to scroll.
  - Lazy-loaded; skipped if WebGL is unavailable or reduced motion is set.
- **No stock people photos.** The visuals are:
  - product dashboards built in code (`src/components/mockups.tsx`)
  - Trackier's real client logos, G2 and award badges
  - abstract glass 3D renders generated with ChatGPT/Codex (`public/images/3d`)
- **API and JSON examples** (`src/components/Code.tsx`, `/developers`):
  - tabbed, syntax-highlighted samples for an S2S postback, a curl call to the reporting API, the JSON response, a signed webhook payload and a Node SDK
  - a REST endpoint table, postback parameters and webhook events
- **27 routes:**
  - Home, Platform (plus 5 modules), Solutions (plus 6 industries), Pricing, Developers
  - Demo, Trial, Contact, Who we are, Careers, Newsroom, Security
  - Blog (plus posts), Case studies (plus detail), Glossary, Knowledge base, Privacy, Terms, 404

## AI workflow
- **Claude Code:** design system, 3D hero, all pages, QA (Playwright screenshots at 1440 and 375).
- **ChatGPT/Codex desktop app:** generated the 3D renders.
- **Skills used:** algorithmic-art, theme-factory, frontend-design and webapp-testing (from `anthropics/skills`), plus Codex on Crack.
- **Earlier iterations** are kept in `../trackier-mock-v1-archive` and `../trackier-mock-v2-archive`.
