# 0010 — Data Grid integration and testing

**Status:** Accepted · 2026-11-28 · Spike S8

## Findings

- jsdom: the grid renders without virtualization — 100 rows (the Community page limit) of 200 in every mode.
- Chromium: with defaults only the visible rows (10 in a 400 px container) render; `autoHeight` and `disableVirtualization` render all rows of the page.
- `apiRef` passed as a plain `{ current: null }` object is filled by the grid (`getRowsCount()` = 200) in both environments.

## Decision

- Behavior that depends on layout (virtualization, scrolling, column resize, keyboard navigation across the viewport) is tested in `*.browser.spec.ts`; everything else in jsdom.
- `injectGridApiRef()` returns `{ apiRef: { current: null }, ready: Signal<boolean> }`, the object is passed as the `apiRef` input.
- Cell, edit-cell and header templates are directives collected by `MuiDataGrid` and merged into `columns` in a `computed` (the user's array is never mutated).
