# Ebenezer Noble — Portfolio (React + Vite)

## Run locally
```
npm install
npm run dev
```
Open the printed localhost URL.

## Build for production
```
npm run build
```
Outputs to `dist/` — deploy that folder to Vercel, Netlify, or GitHub Pages.

## Deploy in one click
- **Vercel**: `npx vercel` from this folder, or drag the project into vercel.com/new
- **Netlify**: drag the `dist/` folder (after `npm run build`) into app.netlify.com/drop

## Structure
- `src/data/content.js` — all resume content (edit this to update text without touching components)
- `src/components/` — Hero, About, Experience, Projects, Skills, Contact, Nav, Cursor, Hud
- `public/resume.pdf` — swap this file to update the downloadable résumé (keep the filename `resume.pdf`, or update the path in `content.js`)

## Notes
- Custom cursor only renders on fine-pointer (mouse/trackpad) devices — untouched on mobile/touch.
- All motion respects `prefers-reduced-motion`.
- Built with React 18, Vite, and Framer Motion.
