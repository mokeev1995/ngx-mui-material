---
name: write-docs
description: Write NG-DOC pages, demos, playgrounds, previews and TSDoc for ngx-mui-material, in English and Russian. Use whenever a component, guide or feature is added or changed.
---

# Docs

The docs app is `projects/docs` (NG-DOC, Vite engine). Read ADR 0003 (platform) and ADR 0008 (localization).

## A component page

1. `npx ng g ./tools/schematics:docs-page chip` (a catalog id) → `pages/<section route>/chip/` with `ng-doc.page.ts` (title and Markdown file per `DOCS_LOCALE`), `index.md`, `index.ru.md`, `demos/chip-basic-demo.ts` and any missing category. Add the playground to `ng-doc.page.ts` by hand.
2. **One demo per section of the MUI page, in the same order** (`demos/chip-<section>.ts`, created with `ng g component … --flat --skip-tests`). A section that makes no sense in Angular gets a note "N/A — reason" instead.
3. Page structure: intro + badges + link to MUI → demos → playground → _Angular specifics_ (binding, forms, slots, events) → accessibility → API (generated) + link to the MUI React API.
4. Demo texts go through `t({ en: '…', ru: '…' })` from `app/i18n/i18n.ts`. No literal user-visible strings in demos. Markdown starts with text: NG-DOC prints the title.
5. Write in your own words; never copy MUI text.
6. Previews: register the hero demo in `preview/preview-registry.ts`, then `npm run build:docs && npm run docs:previews -- --id=chip`; commit `public/previews/chip-light.png` and `chip-dark.png`.
7. Catalog: set the entry's `status` in `catalog/catalog.ts` (`planned` → `in-progress` → `stable`/`experimental`); `npm run check:catalog` checks pages, previews, exports and ROADMAP.

## Guides

`npx ng g ./tools/schematics:docs-page <name> --category=<getting-started|customization|integration|about> --title=… --title-ru=… --order=N` → `index.md` + `index.ru.md`. Explain why, then how; every code sample is a live demo where possible.

## TSDoc

Every public export: summary, `@param`/`@returns`, an `@example`, `@see` to the MUI page for wrappers, `@experimental` for experimental entry points.

## Check

```bash
npm run build:docs && npm run test:e2e
npm start      # manual pass: demos, code tabs, playground, dark theme, RU build
```
