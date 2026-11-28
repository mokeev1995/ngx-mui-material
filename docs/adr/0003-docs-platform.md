# 0003 — Documentation platform: NG-DOC

**Status:** Accepted · 2026-11-28 · Spike S5 · chosen by the user

## Context

We need MUI-like documentation: a landing page, an all-components gallery with images, multi-page product sections (Data Grid), live Angular demos with their source, a playground, API reference, search, English and Russian. Compared: NG-DOC, a custom Analog site, Storybook 10, Astro Starlight (PLAN, Context).

## Findings (S5, NG-DOC 22.2.1, Vite engine)

- `ng add @ng-doc/add` on an Angular 22 SSR app switches `build`/`serve` to `@ng-doc/builder:vite-application` / `vite-dev-server` with `vite.config.mjs`, wraps `main.server.ts` with `withNgDocContentReady`; the Angular build options move to `build-angular` (used by `test`).
- A page demo with an `injectReactComponent` wrapper renders MUI, the demo is interactive after the browser takes over, the TypeScript source tab is shown automatically, no console errors.
- The playground lists signal inputs (union types as selects, booleans as checkboxes) and updates the MUI component. Once, the first change after load appeared only with the next one — to be checked by the docs e2e in stage 4.
- Every route is prerendered to static HTML; the server build is not a web server (`outputMode: server` and `server.ts` are not used). Deploy to GitHub Pages as a static site.
- `budgets`, `outputHashing`, `optimization` of `build-angular` are ignored by the Vite engine.

## Decision

NG-DOC with the Vite engine for `projects/docs`; static prerendered deployment to GitHub Pages; React/MUI markup is server-rendered (ADR 0006); localization per ADR 0008.

## Consequences

- Custom pages (landing, gallery, previews) are our own routes before `NG_DOC_ROUTING`.
- Bundle size budgets must be checked by our own script (stage 30), not Angular budgets.
