---
name: release
description: Prepare a release of the ngx-mui-material npm package (version bump, changelog, ng add and tarball smoke tests). Use only when the user asks to release or publish.
---

# Release

Publishing and pushing are outward-facing: confirm with the user before pushing tags or `npm publish`.

1. `npm run verify` is green.
2. Choose the version (SemVer; before 1.0 a breaking change bumps the minor). Bump it:
   ```bash
   npm version <x.y.z> --no-git-tag-version --prefix projects/ngx-mui-material
   ```
   and update `VERSION` in `projects/ngx-mui-material/src/lib/version.ts` (a test enforces they match).
3. `CHANGELOG.md`: move _Unreleased_ under `## [x.y.z] - YYYY-MM-DD`, leave an empty _Unreleased_.
4. Smoke tests:
   - `npm run test:ng-add` (pack → fresh `ng new` → `ng add <tgz>` → build → Playwright).
   - By hand, outside the workspace: `npx -y @angular/cli@22 new smoke --defaults --skip-git`, `ng add <path>/ngx-mui-material-x.y.z.tgz`, follow the README quick start verbatim, `ng build`, click the button, submit the demo form. Repeat with `--ssr` and check that `curl` of the page contains `MuiButton-root`.
5. Commit `chore(release): x.y.z`.
6. **Ask the user**, then tag `vx.y.z` and push the tag: the `release` workflow verifies, publishes with npm **Trusted Publishing** (OIDC, no token in the repository; provenance is automatic) and creates the GitHub Release from CHANGELOG.

## Trusted Publishing

- The package settings on npmjs.com (Settings → Trusted publishing) name GitHub Actions, `mokeev1995/ngx-mui-material`, workflow `release.yml`. Renaming the workflow file breaks publishing.
- `repository.url` in `projects/ngx-mui-material/package.json` must match the GitHub repository exactly.
- The job needs `permissions: id-token: write`, a GitHub-hosted runner and npm CLI ≥ 11.5.1 (the workflow updates npm to the latest release only when the bundled one is older).
- Trust can only be configured for a package that exists on npm: the very first version is published by the maintainer by hand (see CONTRIBUTING, "Releases").
