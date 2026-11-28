# 0001 — Architecture on top of ngx-react-interop

**Status:** Accepted · 2026-11-28

## Context

We want Material UI and MUI X in zoneless, signal-based Angular 22+ apps without rewriting MUI. `ngx-react-interop` (our package, `^1.0.0`) already renders React components as portals into one shared React tree, maps signal inputs/outputs to props, projects content and slots, and supports forms helpers and SSR.

## Decision

- **One npm package `ngx-mui-material`** with secondary entry points, one per MUI package: `.` (core), `/material`, `/router`, `/testing`, `/lab` (to be confirmed), `/x-data-grid`, `/x-date-pickers`, `/x-charts`, `/x-tree-view`, `/x-scheduler` and `/x-chat` (both experimental). One version and one CHANGELOG.
- **Peers, not dependencies.** `@angular/*`, `react`, `react-dom` and `ngx-react-interop` are peers. Every `@mui/*` and `@emotion/*` package is an **optional** peer, so apps install only what they use (`ng add` installs them).
- **No duplication of interop.** Mounting, React contexts, slots, SSR and the props aggregator come from `ngx-react-interop`. This library adds wrappers, naming conventions, MUI providers (`provideMui`), integrations (forms, router, DOM attributes) and `ng add`.
- **Entry point boundaries** are enforced by ESLint: entry points import each other only by package name; `/material` never imports `/x-*`; `/x-*` may import the core and `/material`; `/testing` is imported only by specs.
- **Community (MIT) first.** Pro/Premium MUI X packages get their own entry points after 1.0.

## Consequences

- Tree-shaking per entry point; a missing optional peer only breaks the entry point that needs it.
- Bugs or missing features in `ngx-react-interop` are fixed in its own repository (with the user's agreement), not worked around here.
- The peer ranges of MUI are tested in a CI version matrix (Angular 22/latest × React 19/latest × MUI 9/latest).
