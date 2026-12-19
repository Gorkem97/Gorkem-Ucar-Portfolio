# Görkem Uçar · Portfolio

Personal portfolio: React 19, Vite 6, TypeScript and Tailwind CSS v4. Deployed to GitHub Pages: https://gorkem97.github.io/Gorkem-Ucar-Portfolio/

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in dist/
npm run lint     # type check (also runs in CI)
```

## Where things live

| What | Where |
|---|---|
| English content (source of truth, mirrors the CV) | `src/data/portfolioData.ts` |
| Italian text, merged onto English by `id` | `src/data/portfolioData.it.ts` |
| UI strings and the EN/IT switch | `src/i18n.tsx` |
| Design tokens (colors, fonts) | `src/index.css` |
| Page sections | `src/components/` |
| CV, images, videos, share image | `public/` |
| SEO tags and structured data | `index.html`, `public/robots.txt`, `public/sitemap.xml` |

## Language

The language is picked from `?lang=en|it`, then localStorage, then the browser language. Example Italian link: `/?lang=it`.

## Updating the CV

Replace `public/Gorkem_Ucar_CV.pdf`, then keep `portfolioData.ts` (and the Italian file) in sync with it.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: install, type check, build, publish to GitHub Pages (Settings → Pages → Source: GitHub Actions).
