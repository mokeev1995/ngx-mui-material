---
name: create-wrapper
description: Create an Angular wrapper for a Material UI or MUI X component (spec first, generated inputs/outputs, children audit, docs page, demos, previews, catalog, roadmap). Use for every new MUI component.
---

# Create a wrapper

Read PLAN §1.3 (anatomy), §1.4 (output names), §1.5 (children) first. Controls also follow the `create-form-control` skill.

1. **Inventory.** Open the MUI page (URL in ROADMAP). Write the list of its demo sections into the ROADMAP row (_Demos_ `0/N`). Mark the row 🔄.
2. **Children audit.** `grep -n "Children\|cloneElement" node_modules/@mui/<pkg>/<Comp>/<Comp>.js`. Result in the _Children_ column: `context` (nested wrappers work), `collect` (parent renders children, PLAN §1.5), `data` (items as data) or `—`.
3. **Spec first.**
   ```bash
   npx ng g ./tools/schematics:wrapper chip --entry=material --react=Chip --spec-only
   ```
   Add the specific behaviors (stage notes in PLAN §5) as `it`s. Run the file → **red**.
4. **Wrapper.** Same command without `--spec-only` (the spec is kept). Contract → green. Implement each specific behavior red → green → refactor. Options: `--from` (module, default `@mui/material/<React>`), `--named` (named export, MUI X), `--props` (props type, with type arguments for generic ones: `"AutocompleteProps<unknown, boolean, boolean, boolean>"`), `--root`, `--docs`, `--form-control=value|checked`, `--collector` (renders the children that register with it), `--collected-by=<parent>`. Content (`<ng-content />`) is detected from the MUI `children` prop. Review the generated `outputs` mapping comments: the emitted argument is guessed from parameter names (R5).
5. `npm run check:props` — no missing props. Exclusions need `@muiExclude name — reason` on the class.
6. **Docs.** `npx ng g ./tools/schematics:docs-page …` (see `write-docs`): one demo per MUI section, EN + RU, playground, `npm run docs:previews -- --id=<page>`.
7. **Bookkeeping.** Catalog `status: 'stable'` (or `experimental`), ROADMAP row ✅, CHANGELOG _Unreleased → Added_.
8. `npm run verify`.

## New entry point

`npx ng g ./tools/schematics:entry-point <name> --peer=@mui/<package>` creates an empty public API: `test/entry-points.spec.ts` (every entry point exports something) stays red until the first wrapper of the entry point is generated. Generate the entry point and its first wrapper in the same task.

## Reminders

- Inputs use MUI names and types (`ChipProps['variant']`); `sx`, `className`, `slots`, `slotProps` are inputs; `class` on the host does nothing (`display: contents`).
- Native DOM events (`onClick`, `onKeyDown`, …) are **not** outputs: `(click)` works through the host.
- ReactNode props accept a string or `<ng-template reactSlot="name">`; render props use `[reactSlotParams]`; render props that need MUI's props spread onto an element use `AngularTemplate` (see `../angular-react-interop/projects/showcase/src/bridges/mui/autocomplete.ts`).
- Components that need a measurable child (Tooltip, ClickAwayListener, transitions) wrap content in an element.
