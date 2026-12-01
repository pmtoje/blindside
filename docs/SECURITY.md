# Security

## Current posture (foundation)

| Control | Implementation | Verified by |
|---|---|---|
| Content Security Policy | Static policy in `src/lib/security/headers.ts`: `default-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`, `upgrade-insecure-requests` (prod) | Unit + E2E |
| Clickjacking | `X-Frame-Options: DENY` + CSP `frame-ancestors 'none'` | Unit + E2E |
| MIME sniffing | `X-Content-Type-Options: nosniff` | Unit + E2E |
| Transport | HSTS 2 years, `includeSubDomains; preload` (prod only) | Unit |
| Referrer leakage | `strict-origin-when-cross-origin` | Unit + E2E |
| Powerful features | `Permissions-Policy` denies camera, mic, geolocation, payment, USB, FLoC | Unit |
| Cross-origin isolation | COOP `same-origin`, CORP `same-origin` | Unit |
| Fingerprinting | `X-Powered-By` removed | E2E |
| Config safety | Env validated with Zod at start-up; only `NEXT_PUBLIC_*` reaches the browser; `.env*` git-ignored | Unit |
| Error disclosure | Error pages show no stack traces; server logs omit headers/cookies; health endpoint returns only `{status:"ok"}` | E2E |
| Pre-launch exposure | Site-wide `noindex` and `Disallow: /` until `NEXT_PUBLIC_SITE_INDEXABLE=true` | Unit + E2E |
| Dependencies | `npm audit --omit=dev --audit-level=high` in CI | CI |

### Known trade-off: `'unsafe-inline'` in `script-src`

Next.js injects inline bootstrap scripts. A nonce-based CSP removes the need
for `'unsafe-inline'`, but it forces every page to render dynamically, which
costs LCP and caching. For static public pages with no user input, the static
policy is the documented Next.js approach. **When authenticated or admin areas
exist**, they will get a nonce-based CSP via `src/proxy.ts`, since they are
dynamic anyway. Next.js's experimental SRI (`experimental.sri`) is the other
option, to revisit when it is stable.

## Controls to add with features (only if those features are approved)

| Threat (OWASP) | Planned control |
|---|---|
| Injection / XSS | Zod validation on server for every input; React escaping; no `dangerouslySetInnerHTML` with user data; parameterised queries only (Supabase client / SQL params) |
| CSRF | Server Actions (Next.js checks Origin) or same-site `Lax`/`Strict` cookies + Origin check on route handlers |
| Broken access control / IDOR | Authorisation on the server for every request; Postgres RLS; never trust IDs from the client without an ownership check |
| Brute force / API abuse | Rate limiting per IP + per account on auth and form endpoints (Upstash or the host's edge rate limiting); bot protection (Turnstile) on public forms |
| Session hijacking | `HttpOnly`, `Secure`, `SameSite` cookies; rotation on login; short-lived sessions for admins |
| Privileged accounts | MFA (TOTP) mandatory for admin roles |
| File uploads | Type allow-list by magic bytes, size limits, private bucket, signed URLs, no execution |
| Sensitive data | Secrets only in server env / platform secret store; logs exclude PII |

## Nigeria Data Protection Act 2023

Applies if the site processes personal data of people in Nigeria. A plain
website that collects nothing has a small footprint. Once forms, analytics or
accounts are confirmed, the site needs:

- a privacy notice (controller identity, purposes, lawful basis, retention, rights, contact);
- consent before non-essential cookies or analytics;
- data minimisation in forms;
- processor agreements with each vendor (hosting, email, analytics, monitoring);
- breach response within 72 hours to the NDPC;
- registration with the NDPC if the controller meets the "data controller of major importance" thresholds.

These are business and legal decisions. Engineering will implement them, but
they are listed in PRODUCT_REQUIREMENTS.md (Q6) for the owner to decide.

## Reporting

Security issues should go to the project owner privately, not to public issues.
