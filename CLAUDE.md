# CLAUDE.md

Guidance for Claude Code (and humans) working in this repository.

## Project

`ngx-mui-material` is an npm library of Angular components that wrap **Material UI** and the **MUI X Community** packages (Data Grid, Date and Time Pickers, Charts, Tree View, Scheduler, Chat) for **zoneless, signal-based Angular (≥ 22)** with **React (≥ 19)**. Wrappers are built on [`ngx-react-interop`](https://github.com/mokeev1995/ngx-react-interop) (`../angular-react-interop` locally, `^1.0.0` on npm).

- Plan and architecture: [`docs/PLAN.md`](docs/PLAN.md) (Russian). Read §1 before writing a wrapper.
- Progress tracker: [`docs/ROADMAP.md`](docs/ROADMAP.md) (Russian). Update it at the start and the end of every task.
- Decisions: [`docs/adr/`](docs/adr). Read the relevant ADR before changing architecture; add an ADR for every architectural decision.

## Layout

```
projects/ngx-mui-material/        library (@angular/build:library; entry points = package.json "exports")
  src/                            core: provideMui, theme, DOM attributes, form control binding, children collectors
  material/ router/ testing/ …    secondary entry points (each: src/public-api.ts)
  schematics/                     shipped schematics (ng add), compiled separately with tsc
  test/                           test setup, contract helpers, package-level tests
projects/docs/                    NG-DOC documentation app (stage 4)
tools/schematics/                 dev-only schematics of this repo: wrapper, entry-point, docs-page (stage 3)
tools/*.mjs                       check-props, check-catalog, docs-previews, release-notes, ng-add-smoke
docs/                             PLAN.md, ROADMAP.md, adr/, reviews/
.claude/skills/                   project skills (see below)
```

Imports between entry points and from docs use the package name (`ngx-mui-material/material`). Root `tsconfig.json` `paths` map these names to the sources. Do not confuse `tools/schematics` (generators for developing this repo) with `projects/ngx-mui-material/schematics` (`ng add`, shipped to users).

## Commands

| Task                                | Command                                                                                                                         |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Library unit tests (Vitest, jsdom)  | `npm run test:watch` · single run: `npm test`                                                                                   |
| One test file                       | `npx ng test ngx-mui-material --watch=false --include='**/button.spec.ts'`                                                      |
| Browser tests (`*.browser.spec.ts`) | `npm run test:browser`                                                                                                          |
| Coverage (≥ 90 % gate)              | `npm run test:coverage`                                                                                                         |
| Lint / format / types / spelling    | `npm run lint` · `npm run format` · `npm run typecheck` · `npm run spell`                                                       |
| Unused code and dependencies        | `npm run knip`                                                                                                                  |
| Build library + package checks      | `npm run build && npm run check:package`                                                                                        |
| Tools tests (schematics, checks)    | `npm run test:tools`                                                                                                            |
| MUI prop coverage of wrappers       | `npm run check:props` (report: `dist/reports/api-coverage.md`)                                                                  |
| Generate a wrapper (spec first)     | `npx ng g ./tools/schematics:wrapper <name> --entry=material --react=<Export> --spec-only`, then the same without `--spec-only` |
| Docs: dev server / unit tests       | `npm start` (http://localhost:4200/ngx-mui-material/) · `npx ng test docs --watch=false`                                        |
| Docs: build EN + RU site            | `npm run build:docs` (→ `dist/docs/site`; one language: `node tools/build-docs.mjs --locale=ru`)                                |
| Docs: e2e / gallery previews        | `npm run test:e2e` · `npm run docs:previews [-- --id=button]` (both need `build:docs` first)                                    |
| Docs catalog DoD                    | `npm run check:catalog`                                                                                                         |
| Generate a docs page                | `npx ng g ./tools/schematics:docs-page <catalog-id>` · guide: `… <name> --category=integration --title=… --title-ru=…`          |
| Add an entry point                  | `npx ng g ./tools/schematics:entry-point <name> --peer=@mui/<package>` (red until its first wrapper)                            |
| **All gates**                       | `npm run verify`                                                                                                                |

Releases: npm Trusted Publishing from `.github/workflows/release.yml` (no npm token; see the `release` skill). The first version (`0.1.0-alpha.1`) was published by hand and Trusted Publishing is set up (NPM1 done). **From stage 23 on, every finished stage ends with a new `0.1.0-alpha.N` release** (`release` skill: bump, CHANGELOG, `chore(release)` commit, push, tag `vX.Y.Z-alpha.N`); the user approved this as a standing rule.

`npm run build` also compiles the shipped schematics (`build:schematics`); `npm run test:ng-add` packs the build, runs `ng add` in a fresh `ng new` app, builds it and checks a button in Chromium (needs network; run `npm run build` first). Schematic specs run with `npm run test:tools`.

## Non-negotiable rules

### Process

- **TDD.** A failing test first, then the simplest code that passes, then refactor. No production code without a test that needed it. Use the `tdd` skill.
- **Generate with the Angular CLI.** Wrappers, entry points and docs pages come from the repo schematics (`npx ng g ./tools/schematics:wrapper …`), other Angular classes from `ng g component|directive|service|class`. Edit the generated files; do not create component files by hand.
- **Definition of done** for a wrapper (DoD-W, PLAN §4): spec green · `check:props` clean · form contract (for controls) and the control added to the Forms demo · TSDoc · docs page EN + RU · one demo per MUI section · playground · previews light/dark · catalog entry · CHANGELOG · ROADMAP.
- Run `npm run verify` before every commit.
- **After the stable `1.0.0`:** work happens in a branch with a pull request into `main` (never push to `main`); `main` is protected (see CONTRIBUTING).
- **Stages:** stage commit → review (`stage-review` skill, notes in `docs/reviews/stage-NN.md`) → fix commit. Commit without asking; **never push, create the GitHub repository or publish without the user's explicit permission.**

### Principles applied here

- **SRP:** a wrapper maps one MUI component. Providers, DOM attributes, the form control binding, field state and child collectors are separate units.
- **OCP:** integrations are directives or host directives (`contributeReactProps`), never edits of every wrapper.
- **DIP:** `MuiFormControlBinding` depends on the `MUI_VALUE_HOST` token, not on concrete components.
- **KISS / YAGNI:** nothing beyond MUI except the Angular integrations in the plan. Install a dependency when the first code needs it.
- **DRY:** shared core primitives, contract test helpers, one docs catalog. `tools/schematics/naming.cjs` is the only source of output names; `versions.ts` is the only source of versions for `ng add`. Reuse `ngx-react-interop`, never copy it.

### Angular

- Signal APIs only: `input()`, `model()`, `output()`, `viewChild()`, `contentChild(ren)()`, `inject()`, `host: {}`. ESLint bans `@Input/@Output/@ViewChild/@ContentChild/@HostBinding/@HostListener/NgZone`.
- Zoneless: state that drives templates is signals.
- Standalone, `ChangeDetectionStrategy.OnPush`, `@if/@for`. File names have no type suffix (`button.ts` → `MuiButton`).
- Angular classes live in `.ts`, never `.tsx`. Build React elements with `createElement`.
- Selectors: library `mui-` (elements, kebab-case) / `mui` (attributes, camelCase); docs `docs-`.
- Wrapper anatomy: PLAN §1.3 rules 1–12 (host `display: contents`, all own MUI props as inputs, `MUI_DOM_ATTRIBUTES`, native DOM events via the host, `reactSlot` templates for ReactNode props).
- Output names: PLAN §1.4 table (R1 `x` + `onXChange` → `model`; R2 value + `onChange` → `model`; R3 native names → `closed`, `opened`, `errored`, …; R4 `onFooBar` → `fooBar`).

### Forms (PLAN §1.6, ADR 0005)

- A control declares `hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding]`, `providers: [provideMuiValueHost(() => Cmp)]`, the Signal Forms contract fields and uses `injectMuiFieldState`. Users write only `formControlName`, `ngModel` or `[formField]`; no `reactValueAccessor` attribute.
- `ReactValueAccessor` from interop is **not** used as a host directive: its options are inputs only, and it always contributes `value`, overriding `[(value)]`.

### React

- Function components and hooks only; Rules of Hooks; StrictMode-safe effects. `.tsx` only for internal React helpers.

### SSR

- No `window`/`document` at module top level; DOM through `inject(DOCUMENT)`. Follow the SSR rules of `ngx-react-interop` (its CLAUDE.md, ADR 0013).

## Testing notes

- `IS_REACT_ACT_ENVIRONMENT` is set in `projects/ngx-mui-material/test/setup.ts`.
- Contract helpers (stage 2): `describeWrapperContract`, `describeFormControlContract`, `renderWrapper`; flush Angular and React together with `flushReact` from `ngx-react-interop/testing`; `provideMuiTesting()` turns off transitions and ripples.
- Layout-dependent behavior (virtualization, positioning, drag) goes to `*.browser.spec.ts` (Chromium).
- MUI animates colors: wrap computed-style assertions in `waitFor`.

## Pitfalls

Found by the stage 1 spikes (details in the ADRs):

- An output named like a DOM event (`click`) fires `(click)` twice: the output and the bubbling DOM event (ADR 0002).
- A host directive must not `inject()` its host component in the constructor (NG0200 cycle): read it lazily through `Injector` (ADR 0005).
- `[formField]` provides its own `NgControl` that is not an `NgControl` subclass. Never set `valueAccessor` on it, or Signal Forms take the CVA path and drop `FormValueControl` (ADR 0005).
- Angular calls `registerOnChange(noop)` again while destroying a control; subscribe only once. `FormControlName.control` is set only after registration (ADR 0005).
- Wrappers nested inside an SVG or a list/table parent break the namespace or the DOM structure: such parents collect their children (ADR 0004, 0009).
- jsdom does not virtualize the Data Grid (it renders a full page of 100 rows); virtualization and layout go to `*.browser.spec.ts` (ADR 0010).
- `ng-doc.page.ts` runs in Node **and** in the browser bundle; read the docs locale only as `process.env.DOCS_LOCALE` (Vite `define`) (ADR 0008).
- Schematics: `addDependency(…, { type: DependencyType.Dev })` (not `'dev'`); `addRootProvider` is not idempotent (ADR 0011).
- AOT: component `selector`/`template` must be static strings; tests cannot build components in a loop or from a factory.
- In jsdom (Node) MUI's global styles load a second, CommonJS instance of `@emotion/react` that ignores the cache from context: test anything about Emotion styles (keys, nonce, order) in `*.browser.spec.ts` (D8).
- Emotion's `prepend` does not move global styles; `withStyledEngine({ injectFirst })` uses an insertion point (D11).
- MUI TextField-like components put `aria-*` on their root `div`: such controls provide `MUI_MANUAL_DOM_ATTRIBUTES` and place `MuiDomAttributes.attributes()` on the inner element (D9).
- Contract helpers create wrappers with `createComponent` (`test/render.ts`), because AOT test templates cannot be generated; form hosts are declared per spec (`test/forms-contract.ts`).
- A fixture whose first render threw cannot be torn down: such a test sets `teardown: { rethrowErrors: false }`.
- Docs: `provideNgDocTexts()` with no arguments throws NG0201 (it injects its overrides with `self`); call it only with texts.
- Docs: NG-DOC prints the page title itself; Markdown pages start with text, not `# {{ NgDocPage.title }}`.
- Docs: `npm run typecheck` does not cover `projects/docs/src` (it imports `@ng-doc/generated`, created by the docs build); the docs build and `ng test docs` type-check it.
- Docs: `catalog.ts` is imported by Node tools with type stripping: plain data, erasable TypeScript only, no imports. The root `package.json` is `"type": "module"` for that.
- Docs: `npm start` (the dev server) builds one language, so `/ru/…` does not exist there (NG04002); its language menu links to the built site on port 4300 (`npm run build:docs`, then `node tools/docs-serve.mjs --port=4300`).
- Docs: NG-DOC's search tokenizer is English and drops Cyrillic words (ROADMAP 4.14).
- A collected child (ADR 0004) has no host element in the DOM: only `click` is passed on to `(click)` on it (`ɵcollectableChild`); other native events never fire. A collecting parent renders only its collected children: anything else placed directly in it is dropped. Parents that only count their children (button groups) do not collect; they give each child its position class (ADR 0004 addendum).
- A `model()` takes MUI's new value at once, even with a one-way `[value]`: to refuse a change, set the model back (`group.value.set(…)`), as the toggle button "enforce value set" demo does.
- MUI `Checkbox` (and `Radio`) clone their `icon`/`checkedIcon`: a string icon throws (`reading 'fontSize'`); give an element (`<ng-template reactSlot="icon"><mui-svg-icon …/></ng-template>`).
- Boolean inputs are bound as properties (`[disabled]="true"`); a bare attribute (`disabled`) is a type error (ROADMAP Q11).
- Docs Markdown is a Nunjucks template: wrap code samples that contain `{{ … }}` in `{% raw %}…{% endraw %}`.
- Gallery images are copied at build time: after `npm run docs:previews`, run `npm run build:docs` again before `test:e2e`.
- Vitest in the Angular builder hides `console.log` of passing tests; print diagnostics through a failing `expect` while exploring, never commit it.

## Docs

NG-DOC app in `projects/docs` (stage 4). Pages in English (`index.md`) and Russian (`index.ru.md`), one demo per section of the MUI page, demo texts through `t()`, previews via `npm run docs:previews`, every page registered in `catalog.ts`. Write texts in your own words and link to MUI. Use the `write-docs` skill.

## Commits

Conventional Commits with the scopes from `commitlint.config.mjs` (`repo, core, forms, material, lab, router, testing, ng-add, data-grid, date-pickers, charts, tree-view, scheduler, chat, docs, schematics, tools, ci, deps, release, adr`). Examples: `feat(material): add Button and IconButton wrappers`, `fix(material): address stage 5 review`, `docs(adr): record forms decision`. End commit messages with the `Co-Authored-By` trailer.

## Skills

`tdd`, `create-wrapper`, `create-form-control`, `write-docs`, `verify`, `stage-review`, `track-roadmap`, `release`, `upgrade-deps` (in `.claude/skills/`).

## Don't

- Add `@mui/*` or `@emotion/*` to the library's `dependencies` (optional peers only).
- Publish public API without TSDoc, docs EN/RU and demos.
- Copy MUI documentation text verbatim.
- Push, create the GitHub repository or publish without the user's permission.
- Change `ngx-react-interop` from this repository; interop changes go to its own repository, with the user's agreement.
