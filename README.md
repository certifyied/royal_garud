# Royal Garud Aviation Ventures

The original Figma-exported React website, migrated to a standalone Next.js App Router project. The original content, logo SVG, WebP images, Tailwind theme, page composition, typography, animations and responsive breakpoints have been retained.

## Technology

- Next.js 16.5.3 (App Router and Turbopack)
- React 19.2.4
- TypeScript 5.9.3
- Tailwind CSS 4.2.2 and PostCSS
- npm lockfile for repeatable installation

Node.js 22 LTS is recommended (see `.nvmrc`).

## Development

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No environment variables, Figma runtime, or external API credentials are required.

## Production

```bash
npm run typecheck
npm run build
npm start
```

For Vercel, import the repository as a Next.js project. Use the default Next.js build settings. The contact page renders on demand to support URL enquiry types; the remaining content routes are prerendered. A Next.js runtime is required (do not deploy the source as a plain static HTML folder).

## Project structure

```
public/
  aviation/           Original WebP photography
  favicon.png
src/
  app/               File-based routes, root layout, and global CSS
  components/        Shared UI, header, footer, forms, and page templates
  data/site.ts       Business divisions, content, navigation, enquiry types
  lib/styles.ts      Shared Tailwind class tokens
scripts/
  smoke-test.mjs     HTTP checks of pages, enquiry types, and image URLs
```

Routes are unchanged: `/`, `/about`, `/divisions`, `/aviation-academy`, `/placement-cell`, `/aviation-solutions`, `/courses`, `/careers`, `/partnerships`, `/contact`, `/privacy`, and `/terms`. Unknown routes use a branded 404.

## Design and functionality

- The original CSS theme, Tailwind version, image crop settings, logo, icons, and Google Fonts (Inter and Manrope) are retained. Google Fonts still require a network connection; original fallback fonts are unchanged.
- The header and enquiry form are interactive Client Components. Page content is server rendered, and navigation uses Next.js links instead of custom History API routing.
- The enquiry form remains **preview only**, exactly as in the source. It validates and displays entered information but neither sends nor stores it. Connect an approved backend or email service separately if real submissions are required.

## Smoke test

With the running development or production server:

```bash
npm run test:smoke
```

Set `TEST_URL` to another local or deployed URL if needed.
