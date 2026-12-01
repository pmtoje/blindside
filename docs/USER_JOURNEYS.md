# User journeys

**Status: PENDING the Figma audit.** Journeys come from the prototype's
connections, starting at node `101:2157`, which could not be read.

## How each journey will be recorded

```
J-xx  <name>
Persona / goal:
Entry points:   (URL, nav item, CTA, external link)
Steps:          frame → interaction → frame, with Figma node IDs
Success state:
Failure / empty / loading states:   (designed? if not → DESIGN_AUDIT issue)
Accessibility notes:                (keyboard path, focus management, announcements)
E2E test:       e2e/<file>.spec.ts
```

## Journeys that apply to any site (foundation)

| ID | Journey | Status |
|---|---|---|
| J-00a | Mistyped or stale URL → helpful 404 → back to home | Built and tested |
| J-00b | Unexpected error → error page → "Try again" | Built |
| J-00c | Keyboard user → skip link → main content | Built and tested |

## Blindside journeys

None recorded yet.
