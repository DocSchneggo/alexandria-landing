# Alexandria Landing Page

Standalone landing page for the Alexandria school library catalog and loan system.

## Features

- Hero section with floating book card
- Problem / How it works / Features sections
- Dark mode via CSS variables + `prefers-color-scheme`
- Smooth scroll, reduced-motion support, safe-area insets
- Self-hosted fonts (Plus Jakarta Sans, JetBrains Mono) via Google Fonts preconnect
- Static export ready for GitHub Pages, Netlify, Vercel, etc.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Outputs to `out/` directory (static export).

## Deploy

The `out/` directory can be deployed to any static hosting:

- **GitHub Pages**: Push `out/` to `gh-pages` branch
- **Netlify**: Connect repo, build command `npm run build`, publish directory `out`
- **Vercel**: Connect repo, framework preset "Next.js", output directory `out`
- **Cloudflare Pages**: Build command `npm run build`, output directory `out`