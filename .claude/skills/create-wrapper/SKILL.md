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
   npx ng g ./tools/schematics:wrapper --entry=material --name=chip --react=Chip \
     --from=@mui/material/Chip --props=ChipProps --content --spec-only
   ```
   Add the specific behaviors (stage notes in PLAN §5) as `it`s. Run the file → **red**.
4. **Wrapper.** Same command without `--spec-only` (the spec is kept). Contract → green. Implement each specific behavior red → green → refactor. Flags: `--content` (children/slots), `--form-control=value|checked`, `--collector`, `--collected-by=<parent>`.
5. `npm run check:props` — no missing props. Exclusions need `@muiExclude name — reason` on the class.
6. **Docs.** `npx ng g ./tools/schematics:docs-page …` (see `write-docs`): one demo per MUI section, EN + RU, playground, `npm run docs:previews -- --id=<page>`.
7. **Bookkeeping.** Catalog `status: 'stable'` (or `experimental`), ROADMAP row ✅, CHANGELOG _Unreleased → Added_.
8. `npm run verify`.

## Reminders

- Inputs use MUI names and types (`ChipProps['variant']`); `sx`, `className`, `slots`, `slotProps` are inputs; `class` on the host does nothing (`display: contents`).
- Native DOM events (`onClick`, `onKeyDown`, …) are **not** outputs: `(click)` works through the host.
- ReactNode props accept a string or `<ng-template reactSlot="name">`; render props use `[reactSlotParams]`; render props that need MUI's props spread onto an element use `AngularTemplate` (see `../angular-react-interop/projects/showcase/src/bridges/mui/autocomplete.ts`).
- Components that need a measurable child (Tooltip, ClickAwayListener, transitions) wrap content in an element.
