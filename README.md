# Rapid Aid Automotive

Reception monitor web app built with Vite, React, TypeScript, shadcn-ui, and Tailwind CSS.

## Local development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Deploy to GitHub Pages

This repo includes a GitHub Actions workflow at `.github/workflows/deploy.yml` that builds and deploys the site to GitHub Pages on pushes to `main`.

1. Push this project to `https://github.com/Thayanand/rapid-aid-automotive`.
2. In GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to `main` (or run the workflow manually). The site will be published at:
   `https://thayanand.github.io/rapid-aid-automotive/`

Notes:
- The Vite `base` is configured for `/rapid-aid-automotive/` in production builds.
- Client-side routing is supported on GitHub Pages via `public/404.html` and a small redirect handler in `src/main.tsx`.
