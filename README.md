# BookNook

A React, TypeScript and Vite reading journal prototype. Use a recent Node.js LTS release (22.12+ or 24) and npm.

## Local development

Run `npm ci` and then `npm run dev`. Open the URL printed by Vite.
Use a fictional email and a made-up password of at least six characters. Sign-in only validates the input format. Registration renames the one local demo profile. No credentials are sent or persisted.

The book catalog and reader profiles come from `src/app/data.ts`. Reviews, likes, follows, shelves, collections, the current profile and sign-in state are saved under `booknook-prototype-v1` in localStorage for this browser origin. Signing out keeps the library. Removing that key resets the demo on reload.

## Checks

- `npm run lint` checks the source.
- `npm run build` checks TypeScript and builds the app in `dist`.
- `npm run preview` serves the production build locally.
- `npm run storybook` starts Storybook.
- `npm run build-storybook` generates `storybook-static`.
- `npx playwright install chromium` installs the test browser if needed. Run `npx vitest run` for the Storybook browser tests.

## Manual Vercel setup

Import the repository in Vercel using the Vite preset, build command `npm run build` and output directory `dist`. No API keys or environment variables are required. The rewrite in `vercel.json` serves the SPA entry point on direct visits to nested routes. After deploying, sign in and reload `/books/seven-dials` and `/library/collections/classic-mysteries` to check routing.
