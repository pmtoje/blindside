# Architecture

## Stack

Chosen from the brief's list. The repository was empty, so there was no
existing stack to preserve. Versions are the newest that `create-next-app`
16.4.6 and the test tools resolve together.

| Concern | Choice | Version |
|---|---|---|
| Framework | Next.js, App Router, Cache Components | 16.4.6 |
| UI | React | 19.3 |
| Language | TypeScript, `strict` | 5.x (TS 7 not yet supported by the Next.js toolchain) |
| Styling | Tailwind CSS v4 via `@tailwindcss/turbopack` | 4.3 |
| Validation | Zod | 4.x |
| Unit tests | Vitest + Testing Library + jsdom | 5.x |
| E2E | Playwright + axe-core | 1.63 (pinned to match the browsers in the dev container; bump freely in CI) |
| Runtime | Node.js | ≥ 22.12 (`.nvmrc`) |

**Not added yet, on purpose:** Motion (until a prototype interaction needs
it), Supabase/PostgreSQL (until a confirmed requirement stores data), auth,
CMS, email, analytics, error-monitoring SDK. Each is a decision recorded in
PRODUCT_REQUIREMENTS.md.

## Layout

```
src/
  app/                 routes, layouts, metadata routes (robots, sitemap), API routes
    api/health/        liveness probe
  components/          presentational, reusable UI (design system)
  lib/
    env.ts             Zod-validated configuration
    site.ts            site identity, absolute URLs
    metadata.ts        per-page metadata builder (canonical, OG, noindex)
    routes.ts          public routes (sitemap source) and private paths
    security/          security headers / CSP
  instrumentation.ts   server error reporting hook
tests/unit/            Vitest
e2e/                   Playwright
docs/                  project documentation
```

Planned layers once features are confirmed:

- `src/features/<feature>/` holds the business logic for one feature: schemas, server actions, use cases.
- `src/server/` holds data access (repositories) and external integrations (email, storage). It is server-only, enforced with the `server-only` package.
- Components never import from `src/server` directly. Pages call features, and features call server code.

## Rendering

Public marketing pages are statically prerendered (`○` in the build output)
for the best LCP and lowest hosting cost. Cache Components is enabled so
dynamic islands, such as a form's server action, can be added without making
whole pages dynamic.

## Security model

See SECURITY.md. Headers are set in `next.config.ts` from
`src/lib/security/headers.ts`, which is unit tested.

## Observability

`src/instrumentation.ts` logs server errors as one-line JSON without request
headers. The intended next step is Sentry (or the host's equivalent), pending
approval because it is a third-party data processor under the NDPA. It needs
`SENTRY_DSN` and a CSP `connect-src` addition.

## Data (if approved)

If forms or accounts are confirmed, the default plan is Supabase Postgres with
Row Level Security on every table. Migrations live in `supabase/migrations` and
are applied in CI. Server-side access uses the service role only inside
`src/server`. Nothing is provisioned until a requirement needs it.
