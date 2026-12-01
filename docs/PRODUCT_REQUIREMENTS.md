# Product requirements

**Status: DRAFT.** Business requirements cannot be derived until the Figma
design is readable. This document records what is known, what is assumed,
and what must be decided.

## Known

- Product name: **Blindside**.
- Deliverable: a public website implementing the Blindside Figma prototype (file `Wg4bEItlv7OUxAErwVZn2U`, start node `101:2157`).
- Audience includes Nigeria (the brief cites the Nigeria Data Protection Act 2023), so the default locale is `en-NG`.
- Non-functional targets come from the brief: WCAG 2.2 AA; LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 on mobile; Lighthouse ≥ 95 accessibility, SEO and best practices, ≥ 90 performance; Chromium, Firefox and WebKit support; 320px to ≥1920px.

## Unknown — needs the design or a decision

| # | Question | Why it matters | Owner |
|---|---|---|---|
| Q1 | What is Blindside (product, service, brand, event, media)? | Shapes content model, SEO and structured data type | Product owner |
| Q2 | Which pages and screens exist? | Route map, sitemap | Figma audit |
| Q3 | Are there forms (contact, sign-up, waitlist, booking, payment)? Where do submissions go? | Decides whether a backend, database and email service are needed | Product owner |
| Q4 | Do users log in? Are there roles? | Decides auth, RBAC, MFA | Product owner |
| Q5 | Which content changes often, and who edits it? | Decides whether a CMS/admin is needed | Product owner |
| Q6 | Does the site collect personal data? Lawful basis, retention, data controller contact? | NDPA 2023 compliance, privacy notice, cookie consent | Product owner + legal |
| Q7 | Analytics or marketing tags? | CSP, consent banner, performance budget | Product owner |
| Q8 | Production domain and hosting preference? | Canonical URLs, deployment | Product owner |
| Q9 | Brand fonts and licence for web use? | Typography | Design |

## Functional requirements

None are confirmed. Each will be listed here as `FR-xx` with its source Figma
frame once the audit runs. Per the brief, no business functionality is built
until it is evidenced in the design or explicitly approved.

## Built so far (foundation, design-independent)

| ID | Requirement | Status |
|---|---|---|
| NFR-01 | Security headers on every response | Built, unit and E2E tested |
| NFR-02 | Site not indexable until launch flag is set | Built, unit and E2E tested |
| NFR-03 | Sitemap, robots.txt, canonical and Open Graph metadata | Built (home route only) |
| NFR-04 | Custom 404, error and global-error pages | Built |
| NFR-05 | Skip link, focus styles, reduced-motion support | Built |
| NFR-06 | Health endpoint for hosting checks | Built |
| NFR-07 | Structured server error logging | Built (stderr JSON; monitoring service pending) |
