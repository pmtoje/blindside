# Outstanding issues and external dependencies

| # | Priority | Issue | Needed from | Unblocks |
|---|---|---|---|---|
| 1 | Critical | Figma file unreadable. The MCP connector needs edit access plus a Dev/Full seat, and no REST token is saved on the `blindside` environment | File owner / account holder | Phases 1–3 and every design deliverable |
| 2 | High | Business questions Q1–Q9 in PRODUCT_REQUIREMENTS.md | Product owner | Backend, CMS, auth, privacy scope |
| 3 | High | Brand font files and web licence | Design / owner | Typography |
| 4 | Medium | Firefox and WebKit E2E not yet run (not installed in the dev container) | First CI run on GitHub | Cross-browser sign-off |
| 5 | Medium | CI workflow not yet executed | First pull request | CI verification |
| 6 | Medium | Error-monitoring vendor not chosen (NDPA processor) | Owner approval | Production observability |
| 7 | Medium | Hosting provider and production domain | Owner | Deployment, canonical URLs |
| 8 | Low | Playwright pinned to 1.63 to match the dev container's browsers | — | Bump when convenient |
| 9 | Low | CSP uses `'unsafe-inline'` for scripts (documented trade-off) | — | Revisit for admin areas / when SRI is stable |
