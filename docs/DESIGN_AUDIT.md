# Design audit

**Status: BLOCKED — the Figma file has not been readable.** Nothing in this
document describes Blindside screens, because none have been seen. Do not fill
gaps from assumption; the brief forbids fabricating inaccessible screens.

| Item | Value |
|---|---|
| File | `Wg4bEItlv7OUxAErwVZn2U` ("Blindside-Projct") |
| Prototype start node | `101:2157` |
| Last access attempt | 2026-12-01 |

## Access attempts

| Route | Result |
|---|---|
| Figma MCP connector (`get_metadata`, `get_screenshot`, `create_session`) | Refused: "you don't have edit access to this file". The connected account holds a **View** seat on a **Starter** plan; Figma's MCP server needs edit access to the file, and View/Starter seats get very few MCP calls per month. |
| Figma REST API (`api.figma.com`) | Reachable from the `blindside` cloud environment, but returns `401 Missing credentials`: no `X-Figma-Token` network secret or `FIGMA_TOKEN` variable is saved on that environment yet. |
| Public prototype URL | Not usable: `figma.com` is not on the network allowlist, and the viewer renders client-side only. |

## Unblocking (any one)

1. Owner shares the file with the connected Figma account as **can edit**, and that account gets a Dev or Full seat on a paid plan.
2. Save a read-only personal access token on the `blindside` environment: Network secrets → host `api.figma.com`, header `X-Figma-Token`, no prefix. Then start a new session.
3. Commit PNG (1x and 2x) exports of every frame, plus SVG/image assets, to `/design` with a note on fonts, colours and prototype flows.

## Audit method (to run once access works)

1. List every page; for each, every top-level frame with size, so desktop/tablet/mobile variants are paired.
2. Walk prototype connections from `101:2157` and every other flow starting point; record each hotspot → destination → transition.
3. Extract styles and variables: colours, text styles, effects, grids. Record node IDs as the source of each token.
4. Inventory components and variants (button states, inputs, cards, nav).
5. Screenshot each frame at 1x into `design/reference/` for visual regression comparison.
6. Log every issue below with a priority.

## Issue log

Priority scale: **Critical** (blocks build or a core journey), **High** (broken journey, missing required state, accessibility failure), **Medium** (inconsistency a user would notice), **Low** (polish).

| ID | Priority | Screen / node | Issue | Recommendation | Status |
|---|---|---|---|---|---|
| DA-001 | Critical | Whole file | Design file not accessible to the build team | See "Unblocking" | Open |

All other entries are pending the audit.
