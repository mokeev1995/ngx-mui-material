# 0006 — SSR and prerendering of the docs

**Status:** Accepted · 2026-11-28 · Spike S5

## Findings

With `provideReactInteropServer()` in `app.config.server.ts`, the NG-DOC Vite build prerenders pages whose HTML contains the MUI markup (`MuiButton-root`) and Emotion `<style data-emotion>` tags; the browser takes over without errors and the demo stays interactive.

## Decision

- The docs are prerendered with React markup: every docs page is an SSR check of the wrappers it shows (dogfooding). The docs e2e asserts the server HTML contains the expected MUI classes.
- A separate `projects/ssr-app` is created only if a scenario cannot be covered by docs pages (stage 30).
- Library code follows the interop SSR rules (no `window`/`document` at module level, DOM via `DOCUMENT`).
