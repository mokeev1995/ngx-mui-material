# Contributing

Thanks for helping build `ngx-mui-material`.

## Setup

```bash
npm ci                              # also installs the git hooks (lefthook)
npx playwright install chromium     # browser for browser tests and docs e2e
```

Node ≥ 24.15 is required (`.nvmrc`; CI uses Node 24).

## Workflow

1. **Read** [CLAUDE.md](CLAUDE.md) (rules), the relevant [ADRs](docs/adr) and the stage in the [roadmap](docs/ROADMAP.md).
2. **Test first.** Add a failing test next to the code (`*.spec.ts`), make it pass with the simplest code, then refactor.
3. **Generate, don't hand-write.** Components, wrappers, entry points and docs pages are created with `ng generate` (Angular and the repository's own schematics).
4. **Document as you go.** TSDoc on every public symbol, a docs page in English and Russian with demos for each MUI section.
5. **Record** notable changes in `CHANGELOG.md` under _Unreleased_ and architectural decisions as a new ADR in `docs/adr/`.
6. **Track** progress in `docs/ROADMAP.md`.
7. Run **`npm run verify`** before committing or opening a pull request.

## Commits

[Conventional Commits](https://www.conventionalcommits.org/) are enforced by commitlint (`commit-msg` hook and CI). Allowed scopes are listed in `commitlint.config.mjs`, for example:

```
feat(material): add Button, IconButton and ButtonGroup wrappers
fix(forms): keep fast keystrokes in TextField
docs(adr): record children collection decision
```

## Repository settings (maintainers)

From `1.0.0` on, every change goes through a branch and a pull request into `main` (`feat/…`, `fix/…`, `docs/…`); nobody pushes to `main` directly, releases included (a release is a `chore(release)` pull request, then the tag). Until `1.0.0` the maintainer pushes to `main`.

`main` is protected on GitHub right after the stable release: pull request required, the `CI` jobs must pass (job names as in `.github/workflows/ci.yml`: `quality`, `unit`, `browser`, `build`, `ng-add` for each Angular version, `docs`), branches up to date, linear history, no force pushes. Apply it with the GitHub CLI (list the exact check names from a recent run with `gh run view --json jobs`):

```bash
gh api -X PUT repos/mokeev1995/ngx-mui-material/branches/main/protection --input protection.json
```

where `protection.json` holds `required_status_checks` (`strict: true`, the `contexts`), `enforce_admins: true`, `required_pull_request_reviews` (`required_approving_review_count: 0` for a single maintainer), `required_linear_history: true`, `allow_force_pushes: false` and `restrictions: null`.

## Releases

Releases follow the `release` skill: bump the version, move _Unreleased_ in `CHANGELOG.md`, commit `chore(release): x.y.z`, push the tag `vx.y.z`. The `Release` workflow publishes to npm with [Trusted Publishing](https://docs.npmjs.com/trusted-publishers) (OIDC, no token in the repository) and creates the GitHub Release.

npm can attach a trusted publisher only to a package that already exists, so the first version is published once by a maintainer by hand; after that only the workflow publishes.
