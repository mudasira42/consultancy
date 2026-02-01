# ai consultancy — React Landing Page

Single-page React app built with Vite. Fully responsive, minimal UI, and no backend.

## Development

- `npm install`
- `npm run dev` → local dev server at `http://localhost:5173/`

## Production Build

- `npm run build` → outputs to `dist/`
- `npm run preview` → preview production build locally

## Deploy Options

### Vercel

1. Ensure `vercel.json` is present (builds to `dist/`, SPA rewrites included).
2. Deploy via Vercel dashboard (import repo) or CLI:
   - `npm i -g vercel`
   - `vercel` (first time) or `vercel --prod`

### Netlify

1. `netlify.toml` sets build command and publish directory; SPA redirect configured.
2. Deploy via dashboard (connect repo) or CLI:
   - `npm i -g netlify-cli`
   - `netlify deploy --prod --dir=dist`

### GitHub Pages

1. `npm run build` to generate `dist/`. A 404 fallback is auto-created postbuild.
2. Serve `dist/` via Pages:
   - Push `dist/` to a `gh-pages` branch (e.g., using `gh-pages` npm package) or configure Pages to serve from `docs/`.

## Configuration

- Color palette and fonts are defined in `src/styles.css`.
- Update footer branding in `src/sections/Footer.jsx`.
- Contact form posts to `https://httpbin.org/post`; replace with Formspree/Basin endpoint.

## Accessibility

- Labeled inputs, visible focus states, `aria-live` for form messages, compliant contrast.