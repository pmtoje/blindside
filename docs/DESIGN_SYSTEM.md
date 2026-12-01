# Design system

**Status: structure in place, values PENDING the Figma audit.**

The token *architecture* is built; the token *values* in
`src/app/globals.css` are neutral placeholders and are not the Blindside
brand. When the audit runs, every value is replaced with its Figma source and
the node ID is recorded in the tables below.

## How tokens flow

```
Figma styles/variables ──► CSS custom properties (:root in globals.css)
                         ──► Tailwind v4 theme (@theme inline) ──► utility classes
```

Rules:
- Components use theme utilities (`bg-accent`, `text-fg-muted`) or `var(--…)`, never raw hex.
- One token per Figma style. If Figma has near-duplicates (e.g. two greys 1% apart), log them in DESIGN_AUDIT.md and consolidate with design approval.
- Every text/background pair used must meet WCAG 2.2 AA contrast (4.5:1 body, 3:1 large text and UI). Pairs are checked in the audit and recorded here.

## Colour — PENDING

| Token | Placeholder | Figma value | Figma source | Usage |
|---|---|---|---|---|
| `--color-bg` | `#ffffff` | — | — | Page background |
| `--color-fg` | `#111111` | — | — | Body text |
| `--color-fg-muted` | `#555555` | — | — | Secondary text |
| `--color-border` | `#d4d4d4` | — | — | Dividers, input borders |
| `--color-accent` | `#111111` | — | — | Primary action |
| `--color-accent-fg` | `#ffffff` | — | — | Text on accent |
| `--color-focus` | `#1d4ed8` | — | — | Focus ring (keep ≥3:1 against adjacent colours) |
| `--color-danger` / `--color-success` | `#b91c1c` / `#15803d` | — | — | Form states |

## Typography — PENDING

The system font stack is used until the brand fonts are confirmed. Fonts will
be self-hosted with `next/font/local` (the CSP allows `font-src 'self'` only,
and self-hosting avoids a third-party request on the critical path). Confirm
the font licence permits web embedding.

| Style | Family | Weight | Size (desktop → mobile) | Line height | Tracking | Figma source |
|---|---|---|---|---|---|---|
| Display / H1–H6 / Body / Caption / Button | — | — | — | — | — | — |

Sizes become fluid `clamp()` values between the mobile and desktop frames.

## Spacing, grid, layout — PENDING

Placeholders: `--container-max: 1440px`, `--gutter: clamp(1rem, 4vw, 2.5rem)`,
`--section-space: clamp(3rem, 8vw, 7.5rem)`. Replace with the Figma layout
grid (columns, gutter, margin) per frame width.

## Breakpoints

From the brief. Tailwind defaults cover these; custom ones are added only if a Figma frame demands it.

| Band | Range | Tailwind |
|---|---|---|
| Small mobile | 320–374 | base |
| Mobile | 375–430 | base |
| Large mobile | 431–767 | base / `sm` (640) |
| Tablet | 768–1023 | `md` |
| Laptop | 1024–1439 | `lg` / `xl` (1280) |
| Desktop | 1440–1919 | `2xl` (1536) — add `3xl: 1440px` if frames require exact match |
| Large display | ≥1920 | content capped at `--container-max` |

## Radius, elevation, motion

- Radius placeholders `--radius-sm: 4px`, `--radius-md: 8px`. Pending Figma.
- Elevation: none defined. Shadows are added only where Figma uses them.
- Motion: `--ease-out`, `--duration-fast` (150ms) and `--duration-base` (250ms). A global `prefers-reduced-motion` rule disables transitions and animations. The Motion library is added only when a Figma prototype interaction needs more than CSS transitions.

## Components

| Component | Status | Notes |
|---|---|---|
| `SkipLink` | Built | First tab stop on every page |
| Buttons, links, inputs, nav, footer, cards… | PENDING | Inventory comes from the audit, with every state (default, hover, focus-visible, active, disabled, loading, error) |
