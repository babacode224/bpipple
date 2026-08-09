# B. Pipples Suites

Responsive React/Vite recreation of the B. Pipples Suites website, including the supplied hero videos, local image assets, shared navigation, room catalog, dining, weddings and events, services, About/Location, and Contact routes.

## Run locally

```bash
pnpm install
pnpm dev
```

## Verify a production build

```bash
pnpm check
pnpm run build:vercel
```

The Vercel build emits static files to `dist/public`. All images and videos are bundled under `client/public/assets`, so the deployed site does not depend on Manus storage paths or Manus-only environment variables.

## Vercel deployment

Import the repository into Vercel with the default project root. The committed `vercel.json` sets the install command, uses `pnpm run build:vercel`, publishes `dist/public`, and rewrites client-side routes to `index.html` for Wouter navigation.

The site uses external Google Fonts at runtime. If those should be self-hosted for a fully offline deployment, replace the font link in `client/index.html` with bundled font files.
