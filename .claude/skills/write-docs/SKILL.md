---
name: write-docs
description: Write NG-DOC pages, demos, playgrounds, previews and TSDoc for ngx-mui-material, in English and Russian. Use whenever a component, guide or feature is added or changed.
---

# Docs

The docs app is `projects/docs` (NG-DOC, Vite engine). Read ADR 0003 (platform) and ADR 0008 (localization).

## A component page

1. `npx ng g ./tools/schematics:docs-page --entry=material --section=inputs --name=chip --mui-url=https://mui.com/material-ui/react-chip/` → `ng-doc.page.ts`, `index.md`, `index.ru.md`, `demos/chip-basic.ts`, playground config.
2. **One demo per section of the MUI page, in the same order** (`demos/chip-<section>.ts`, created with `ng g component … --flat --skip-tests`). A section that makes no sense in Angular gets a note "N/A — reason" instead.
3. Page structure: intro + badges + link to MUI → demos → playground → _Angular specifics_ (binding, forms, slots, events) → accessibility → API (generated) + link to the MUI React API.
4. Demo texts go through `t('key')`; add every key to `messages.en.ts` and `messages.ru.ts` (a test checks the key sets match). No literal user-visible strings in demos.
5. Write in your own words; never copy MUI text.
6. Previews: register the hero demo in `preview-registry.ts`, run `npm run docs:previews -- --id=chip`, commit `public/previews/chip-light.png` and `chip-dark.png`.
7. Catalog: set the entry's `status`.

## Guides

`projects/docs/src/app/pages/<category>/<guide>/` with `index.md` + `index.ru.md`. Explain why, then how; every code sample is a live demo where possible.

## TSDoc

Every public export: summary, `@param`/`@returns`, an `@example`, `@see` to the MUI page for wrappers, `@experimental` for experimental entry points.

## Check

```bash
npm run build:docs && npm run test:e2e
npm start      # manual pass: demos, code tabs, playground, dark theme, RU build
```
