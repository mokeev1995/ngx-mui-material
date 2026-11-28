# 0011 — `ng add ngx-mui-material`

**Status:** Accepted · 2026-11-28 · Spike S10 · requested by the user

## Findings

- `ng add <path>.tgz` installs a local tarball and runs its `ng-add` schematic (`"schematics"` + `"ng-add": { "save": "dependencies" }` in `package.json`).
- `addRootProvider` from `@schematics/angular/utility` adds the provider and its import to `app.config.ts` of a standalone app.
- `addDependency(name, range, { type: DependencyType.Dev })` is required for dev dependencies: the string `'dev'` silently adds nothing.
- `addRootProvider` is **not idempotent**: a second run adds the provider again.

## Decision

- Shipped schematics in `projects/ngx-mui-material/schematics` (TypeScript → CommonJS with `tsc`), options and steps as in PLAN §1.10.
- Every rule is idempotent: before `addRootProvider` the schematic checks the config for `provideMui(`; dependencies already present are kept.
- Versions come from a `versions.ts` generated from the library peer ranges at build time.
- Smoke test in CI: pack → fresh `ng new` → `ng add <tgz> --defaults` → build → Playwright.
