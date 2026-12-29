# BriefReady — Next.js + TypeScript

The existing BriefReady landing page has been moved into the Next.js App Router structure. Its original visual markup, CSS, intro animation and navigation interactions are preserved for this migration pass. The landing markup is currently mounted in a client component; it can be refactored into smaller native React components as the product screens are built.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `src/app/` — Next.js App Router pages and global layout
- `src/components/LandingPage.tsx` — landing page client component
- `src/lib/landingMarkup.ts` — preserved landing page markup
- `src/lib/landingInteractions.ts` — intro animation and menu interactions
- `public/` — local image assets

The frontend is still using the original landing-page markup. No backend APIs are connected.
