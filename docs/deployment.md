# Netlify + Neon deployment

Fly.io is no longer the deployment target. The same Netlify site serves the Vite frontend and the Express API through `backend/netlify/functions/api.mjs`. `/api/*` rewrites precede the SPA fallback in `_redirects`. Local development still uses the Express server on port 3001.

## Demo first

`VITE_DEMO_MODE=true` is the Netlify build default while Neon is unconfigured. Catalog records come from repository seed data, and the UI labels them as a demo. Cart state stays in browser storage. Demo checkout only reviews the cart; it never creates an order or charges a payment. API requests are blocked in demo mode, including account creation/login. No Neon credentials are needed to preview the storefront. Once the real environment is configured, set `VITE_DEMO_MODE=false` and rebuild.

## Environment

Link the existing Netlify site to this repository with the root `netlify.toml`. Build: `npm run setup && npm run build`; publish: `frontend/dist`; functions: `backend/netlify/functions`. Node is pinned to 24.19.0. Set `VITE_APP_API_URL=/api` (already the build default); remove an old Fly API override in the dashboard if present.

Set the following runtime variables in Netlify, scoped to Functions:

- `DATABASE_URL`: the existing Neon project's pooled connection URI. Preserve TLS options; prefer certificate verification (`sslmode=verify-full`). Never use a `VITE_` prefix for this secret.
- `JWT_KEY`: a cryptographically random secret of at least 32 bytes.
- `API_URL`: the exact site origin, e.g. `https://oylo.netlify.app`.
- `IS_SECURE=true` and `NODE_ENV=production`.
- AWS credentials only if product uploads are required; existing S3 provider-chain configuration is retained.

Use a separate Neon branch and runtime environment for Deploy Previews. Do not point previews at the production database. Preview auth requires its exact origin in `API_URL`.

## Database initialization

Neon already provisions the database: do not run `db:create` or `db:drop`. With the direct Neon URI configured as `DATABASE_URL` in a private local backend environment, run `npm run db:migrate --prefix backend` once against the intended branch. Do not run migrations during every frontend build or function invocation. Existing migration history is preserved. Do not seed demo accounts in production. A fresh catalog requires approved product/category data and roles.

## Verification and publish

Run `npm run check`. Create a Netlify Deploy Preview and verify `/api/products` returns JSON, then test a direct `/products/<id>` navigation, login/logout cookies, cart persistence, categories, and demo order submission. Checkout does not process payments. Confirm the Eucalyptus photo/size discrepancy documented in PR 36 before presenting catalog data as release-ready.

The repository configuration is prepared; no Netlify site credentials or Neon connection were available during implementation, and no remote migration or deployment was performed.

References: [Express on Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/express/), [Netlify monorepos](https://docs.netlify.com/build/configure-builds/monorepos/), [Neon connection security](https://neon.com/blog/postgres-needs-better-connection-security-defaults).
