---
name: verify
description: Run every quality gate of ngx-mui-material (format, lint, spelling, types, unused code, unit and browser tests with coverage, build, package checks, API and catalog checks, ng add smoke test, docs build and e2e). Use before every commit and before declaring work done.
---

# Verify

```bash
npm run verify
```

It stops at the first failure. Gates (the set grows by stage; ROADMAP lists the active ones):

| Gate                             | Script                             | Fix                                |
| -------------------------------- | ---------------------------------- | ---------------------------------- |
| Formatting                       | `format:check`                     | `npm run format`                   |
| Lint                             | `lint`                             | `npm run lint:fix`                 |
| Spelling (EN + RU)               | `spell`                            | fix, or add to `project-words.txt` |
| Types                            | `typecheck`                        |                                    |
| Unused files/exports/deps        | `knip`                             |                                    |
| Tools tests (schematics, checks) | `test:tools` (stage 3)             |                                    |
| Unit tests + 90 % coverage       | `test:coverage`, `test`            |                                    |
| Browser tests                    | `test:browser`                     |                                    |
| Library build (APF)              | `build`                            |                                    |
| Package correctness              | `check:package` (publint + attw)   |                                    |
| MUI prop coverage                | `check:props` (stage 3)            |                                    |
| Definition of done               | `check:catalog` (stage 3)          |                                    |
| `ng add` in a fresh app          | `test:ng-add` (stage 6)            |                                    |
| Docs build + e2e                 | `build:docs`, `test:e2e` (stage 4) |                                    |

First run on a machine: `npx playwright install chromium`.

Report failures with their output. Never skip a gate silently; a gate that cannot run yet is recorded in ROADMAP with the reason.
