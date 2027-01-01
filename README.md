# Klarvo landing page

React + Vite + React Router. No backend.

Pages: `/` home, `/eye` Klarvo Eye, `/catalog` Klarvo Catalog, `/how-it-works`, `/study`, `/operators`, `/contact`. `vercel.json` rewrites every path to `index.html` so direct links and refreshes work.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Deploy to Vercel

- **Git:** push this folder to GitHub, then "Add New → Project" in Vercel and import it. Vercel detects Vite on its own (build `npm run build`, output `dist`).
- **CLI:** `npx vercel` for a preview deploy, `npx vercel --prod` for production.

## Request-access form

Configured in `src/config.js`.

- With no settings, the form opens the visitor's mail app addressed to `CONTACT_EMAIL`. Change that address to your real one.
- To collect sign-ups instead, set `VITE_FORM_ENDPOINT` in Vercel → Project → Settings → Environment Variables (for example a Formspree URL). The form sends `{ email, source }` as JSON.

## Layout

| Path | What it holds |
| --- | --- |
| `src/globe/engine.js` | Canvas globe: dot-matrix Earth from `world-atlas`, LEO orbits, HUD tags (analyzing, flag, nominal, target), tour legs |
| `src/pages/*.jsx` | One file per page |
| `src/components/PageHeader.jsx` | Header block shared by the inner pages |
| `src/components/Hero.jsx` | Hero, readouts, decision feed. The globe switches between observe and decide on its own |
| `src/components/Audience.jsx` | FOR HUMANS / FOR AGENTS rail and the agents view (`/?view=agents`) |
| `public/llms.txt` | Markdown version of the whole site, shown in the agents view. Written by hand: update it when page copy changes |
| `src/components/Sections.jsx` | Reusable content sections (most copy lives here) |
| `src/components/Stages.jsx` | Development stages on the home page. Move a stage on by changing its `state` |
| `src/components/Chrome.jsx` | Nav (Solutions dropdown, mobile menu) and footer |
| `src/styles.css` | Design tokens (`:root`) and all styles |

The orbit view is illustrative: altitudes are exaggerated, object IDs are random, and the time scale is sped up.
