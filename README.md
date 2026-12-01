# Blindside

The Blindside website, built with Next.js 16 (App Router), React 19, strict TypeScript and Tailwind CSS v4.

> **Status:** the foundation is in place. The Blindside design itself is **not implemented yet**, because the Figma file has not been readable (see [docs/DESIGN_AUDIT.md](docs/DESIGN_AUDIT.md)). The current home page is a placeholder and must not be launched.

## Quick start

```bash
nvm use            # Node 22 (see .nvmrc)
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` | ESLint, zero warnings |
| `npm run typecheck` | Route types + `tsc --noEmit` |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | E2E against a production build (run `npm run build` first). `PW_BROWSERS=chromium` to limit browsers. First time: `npx playwright install` |
| `npm run check` | lint + typecheck + unit + build |

## Environment variables

See [.env.example](.env.example). All variables are validated at start-up in `src/lib/env.ts`; an invalid value stops the server with a clear message.

| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical origin, e.g. `https://www.example.com` |
| `NEXT_PUBLIC_SITE_INDEXABLE` | Production | `true` **only** on production at launch. Otherwise every page is `noindex` and robots.txt disallows all |

## Documentation

| Doc | Contents |
|---|---|
| [PRODUCT_REQUIREMENTS](docs/PRODUCT_REQUIREMENTS.md) | What's known, open questions for the owner |
| [DESIGN_AUDIT](docs/DESIGN_AUDIT.md) | Figma access status, audit method, issue log |
| [DESIGN_SYSTEM](docs/DESIGN_SYSTEM.md) | Token architecture, breakpoints, components |
| [USER_JOURNEYS](docs/USER_JOURNEYS.md) | Journey template and status |
| [ARCHITECTURE](docs/ARCHITECTURE.md) | Stack, layout, rendering, observability |
| [IMPLEMENTATION_PLAN](docs/IMPLEMENTATION_PLAN.md) | Phased plan and live checklist |
| [SECURITY](docs/SECURITY.md) | Controls, CSP trade-off, NDPA notes |
| [TEST_PLAN](docs/TEST_PLAN.md) | Test commands, coverage, latest results |
| [OUTSTANDING_ISSUES](docs/OUTSTANDING_ISSUES.md) | Blockers and external dependencies |

## Deployment

Nothing is deployed yet, and nothing will be without approval. When approved:

1. **Host.** Any Node 22 host that runs `next start` works. Vercel needs no configuration for Next.js. Import the repository, set the environment variables per environment (Preview: `NEXT_PUBLIC_SITE_INDEXABLE=false`), and deploy.
2. **CI.** `.github/workflows/ci.yml` runs on every pull request. Protect `main` so it requires the `verify` and `e2e` checks.
3. **Health check.** Point the host's health check or uptime monitor at `/api/health`.
4. **Rollback.** On Vercel, use "Promote" on the previous production deployment, which takes effect instantly. Elsewhere, redeploy the previous Git tag. Tag each production release as `vYYYY.MM.DD-n`.

### Custom domain and HTTPS

1. Add the domain in the host's dashboard (e.g. Vercel → Project → Settings → Domains), adding both the apex (`example.com`) and `www`.
2. At the DNS provider, create the records the host shows. On Vercel that is typically an `A` record for the apex and a `CNAME` for `www`.
3. The host issues and renews the TLS certificate automatically once DNS resolves. Wait for the "Valid configuration" status.
4. Redirect one variant to the other (e.g. apex → `www`) and set `NEXT_PUBLIC_SITE_URL` to the canonical one.
5. HSTS is already sent in production. Only submit to hstspreload.org once every subdomain serves HTTPS, because preload is hard to undo.
