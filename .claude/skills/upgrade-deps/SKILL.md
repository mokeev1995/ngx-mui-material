---
name: upgrade-deps
description: Upgrade Angular, React, MUI / MUI X or tooling in ngx-mui-material and adapt the wrappers to new or removed MUI props. Use when bumping dependencies or handling a dependabot pull request.
---

# Upgrade dependencies

1. Check versions: `npm view <pkg> dist-tags`. Read the release notes of MUI / MUI X / Angular for breaking changes.
2. Update: `npm i <pkg>@^x.y.z` (prerelease packages — scheduler, chat, lab — with an exact version).
3. `npm run check:props`: new MUI props → new inputs/outputs (naming table, PLAN §1.4); removed props → remove inputs (a breaking change → CHANGELOG). Update `@muiExclude` reasons.
4. Peer ranges in `projects/ngx-mui-material/package.json`; `ng add` versions come from them (`versions.ts` is generated) — run `npm run test:schematics` and `npm run test:ng-add`.
5. `npm run verify`; check the docs by hand for visual changes; regenerate previews if components look different (`npm run docs:previews`).
6. CHANGELOG (_Changed_), supported platforms page, CI compat matrix if the minimum version changes.
7. Commit `chore(deps): …` (or `feat`/`fix` when wrappers change).
