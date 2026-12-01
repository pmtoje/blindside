# Test plan

## Commands

| Command | What it runs |
|---|---|
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules), zero warnings allowed |
| `npm run typecheck` | Generates route types, then `tsc --noEmit` (strict) |
| `npm test` | Vitest unit tests (`tests/unit`) |
| `npm run build` | Production build |
| `npm run test:e2e` | Playwright against `next start` on port 3100. `PW_BROWSERS=chromium` limits browsers |
| `npm run check` | lint → typecheck → unit → build |

## Coverage today (foundation)

| Area | Tests | Where |
|---|---|---|
| Env validation | Defaults, URL normalisation, strict boolean, rejects non-http URLs | `tests/unit/env.test.ts` |
| Security headers | Presence and values; no eval or HSTS in the wrong environment | `tests/unit/security-headers.test.ts`, `e2e/foundation.spec.ts` |
| SEO | Canonical/OG builder, noindex option, robots pre-launch, sitemap matches route list | `tests/unit/metadata.test.ts`, E2E |
| Routes | `/` → 200, unknown → 404, one `h1`, `main` landmark, title | E2E |
| Accessibility | axe WCAG 2.0/2.1/2.2 A+AA on each page; skip link keyboard path | E2E |
| Responsive | No horizontal overflow at 320, 375, 431, 768, 1024, 1440, 1920 px | E2E |
| API | Health endpoint shape | E2E |

### Last local run — 2026-12-01 (Chromium only)

- Lint: pass. Typecheck: pass. Unit: 13/13 pass. Build: pass, all routes static.
- E2E: 24 passed, 8 skipped (the skips are intentional: the width sweep is desktop-only, and the keyboard test doesn't run on mobile).
- Firefox and WebKit are not installed in the development container. They run in CI (`.github/workflows/ci.yml`) and have **not yet been verified**.

## To add with the design

1. **Visual comparison.** Export each Figma frame to `design/reference/<page>-<width>.png`. Capture the same page at the same viewport with Playwright `toHaveScreenshot`. Review the diffs, and record accepted deviations in a design comparison report.
2. **Per-page E2E.** Every route: status, title, meta description, canonical, single h1, heading order, axe scan, overflow sweep.
3. **Interactive elements.** Every link resolves (no 404s), every button does something, menus open and close with the keyboard and Escape, and focus is trapped in and restored from modals.
4. **Forms (if any).** Client and server validation messages, success, error, loading, double-submit prevention, rate-limit response.
5. **Backend (if any).** Route handler and server action tests with Zod edge cases; repository tests against a local Supabase; authorisation tests proving users cannot read or modify others' records.
6. **Performance.** Lighthouse CI on representative pages with mobile emulation, recording actual scores in a performance report.
7. **Manual.** Screen reader passes (VoiceOver on Safari, NVDA on Firefox), 200% and 400% zoom, Windows high-contrast mode, real devices.
