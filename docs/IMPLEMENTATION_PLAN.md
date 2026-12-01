# Implementation plan and checklist

Legend: ✅ done and verified · 🟡 done, not fully verified · ⏳ blocked · ⬜ not started

## Phase 0: Foundation (design-independent)

- ✅ Next.js 16 App Router + React 19 + strict TypeScript + Tailwind v4 scaffold
- ✅ Zod-validated environment config, `.env.example`
- ✅ Design-token architecture (CSS variables → Tailwind theme), with placeholder values
- ✅ Root layout: `lang="en-NG"`, skip link, focus styles, reduced motion
- ✅ Security headers + CSP (unit + E2E tested)
- ✅ SEO plumbing: metadata builder, canonical, Open Graph, robots.txt, sitemap.xml, pre-launch noindex
- ✅ 404, error and global-error pages
- ✅ `/api/health`
- ✅ Server error logging hook
- ✅ Vitest + Playwright + axe; responsive overflow sweep
- 🟡 CI workflow (lint, types, unit, build, audit, E2E ×3 browsers). Written but not yet run on GitHub
- ⏳ Firefox/WebKit E2E. Runs in CI only

## Phase 1: Discovery ⏳ BLOCKED on Figma access (DESIGN_AUDIT.md DA-001)

- ⏳ Page and frame inventory, desktop/mobile pairing
- ⏳ Prototype flow map → USER_JOURNEYS.md
- ⏳ Styles, variables and components → DESIGN_SYSTEM.md
- ⏳ Reference screenshots → `design/reference/`
- ⏳ Issue log with priorities → DESIGN_AUDIT.md
- ⏳ Answers to PRODUCT_REQUIREMENTS.md Q1–Q9

## Phase 2: Design system

- ⬜ Replace token values with Figma values and verify contrast pairs
- ⬜ Self-host brand fonts (`next/font/local`)
- ⬜ Export icons as SVG components and images into `public/` or `src/assets` (no Figma URLs)
- ⬜ Base components with all states: button, link, input, textarea, select, checkbox, nav, footer, plus the cards and sections the audit finds
- ⬜ Add Motion only if prototype interactions require it

## Phase 3: Pages

- ⬜ One route per approved screen, in journey priority order
- ⬜ Fluid layout from 320px to ≥1920px, with mobile adapted from desktop where no mobile frame exists (documented)
- ⬜ Per-page metadata, structured data (type depends on Q1), OG image
- ⬜ Add each route to `src/lib/routes.ts`

## Phase 4: Backend (only what the design and the owner confirm)

- ⬜ Decide per Q3–Q5: none / form handling / accounts / CMS
- ⬜ If data is stored: Supabase schema, RLS, migrations, server-only data layer
- ⬜ Rate limiting, bot protection, email notifications as required
- ⬜ Admin: auth + MFA + RBAC + audit log, nonce CSP

## Phase 5: Quality

- ⬜ Visual comparison against Figma at each breakpoint, with a design comparison report
- ⬜ Full E2E across Chromium, Firefox and WebKit
- ⬜ Lighthouse (mobile), with actual numbers in a performance report
- ⬜ Manual accessibility pass, with a security assessment report

## Phase 6: Production readiness

- ⬜ Choose host (Vercel is the lowest-friction for Next.js 16; any Node 22 host works)
- ⬜ Preview + production environments, secrets in the platform store
- ⬜ Error monitoring (pending approval)
- ⬜ Custom domain + HTTPS (instructions in README)
- ⬜ Set `NEXT_PUBLIC_SITE_INDEXABLE=true` on production only, at launch
- ⬜ Rollback procedure verified

No deployment or paid service will be set up without explicit approval.
