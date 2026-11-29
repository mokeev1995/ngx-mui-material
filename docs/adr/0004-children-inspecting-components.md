# 0004 — Components that inspect or structure their children: collected children

**Status:** Accepted · 2026-11-28, updated 2026-11-29 · Spikes S3, S7, S9 · Q10 resolved

## Context

`ngx-react-interop` renders each wrapper as its own portal (interop ADR 0008). A React parent that clones or counts its `children` (`Tabs`, `Select`, `Stepper`, `Accordion`, `FormControlLabel.control`, `Breadcrumbs`, `AvatarGroup`, `SpeedDial`, `BottomNavigation`) sees one opaque child. Two more problems appeared in the spikes:

- **SVG (S7):** a nested wrapper's portal target is an HTML element inside `<svg>`: React creates `<rect>`/`<g>` in the HTML namespace ("The tag `<rect>` is unrecognized"), so chart composition with nested wrappers renders nothing.
- **Structure and accessibility (S9):** with nested wrappers, `ul` contains `span > mui-list-item > li`. Layout is fine (`display: contents`), but axe reports `list`/`listitem` violations; for tables `table.rows` is empty. `role="none"` on the intermediate elements fixes `listitem` but not `list`.

## Findings

- **S3:** `MuiTabs` collects `contentChildren(MuiTab)` and renders `createElement(Tab, child.props())`: MUI's cloning, selection and `[(value)]` work, `@for` adds/removes tabs, a child's `<ng-template #icon>` slot renders through `AngularTemplate`. `MuiFormControlLabel` collecting a `mui-checkbox` works (clicking the label toggles the child's model).
- **S7:** a container collecting plot children (`BarPlot`, `ChartsXAxis`) renders them inside its own SVG with real sizes.
- **S9b:** `MuiList` collecting `mui-list-item`s gives `ul > li`, axe clean; the item content is the child's `<ng-template #content><ng-content /></ng-template>` rendered with `AngularTemplate`, and nested wrappers inside it (`mui-list-item-text`) still see the `List` context (`dense`).

## Decision

- Default for every wrapper: its own portal (nested wrappers see React context through scopes).
- **Collect** when the React parent clones/inspects children, or when the DOM parent/child relation matters (SVG, lists, tables, menus, image lists): the parent provides a collector token and uses `contentChildren`; a child that finds a collector does not mount, exposes `props: Signal<…>` and its content as a template (`<ng-template #content><ng-content /></ng-template>`); the parent renders `createElement(Child, props, AngularTemplate(content))`.
- Shared primitives in core: `ɵinjectChildCollector()` / `ɵcollectableChild()`, tested once.
- Per-component audit (`grep "Children|cloneElement"`) + a structural check; result in ROADMAP (_Children_: `context` / `collect` / `data`).

## Props of collected children (Q10, resolved)

A collected child must compute its props (inputs → props, outputs → callbacks, `contributeReactProps` contributions such as `MuiDomAttributes`, the `props` option) **without mounting**. `ngx-react-interop@1.0.0` had no public API for that, so it was added upstream: `injectReactProps(Component, options)` (mokeev1995/ngx-react-interop#1, released in 1.1.0; we require `^1.1.1`). `ɵcollectableChild()` in our core uses it: the child always computes its props with `injectReactProps`; when it is not collected it also mounts with `injectReactComponent`.

Children register themselves with the parent's `ɵCollector` (a child nested in another component's template inside the parent is found too, which `contentChildren()` cannot see). `ɵrenderCollected(collector, ordered)` renders the parent's `contentChildren()` in template order, then the other registered children; every child has a stable React key, so React keeps each child's element and state when others are added or removed.

## Consequences

- Natural Angular syntax (`<mui-tabs><mui-tab label="A" /></mui-tabs>`) for every MUI composition.
- Collected children are created even when not projected; their host elements are not in the DOM.

## Addendum (stage 5): parents that only count their children

`ButtonGroup` and `ToggleButtonGroup` look at `children` only to give the first, middle and last button a position class (`getValidReactChildren(children).length`). Everything else (`variant`, `size`, `disabled`, the toggle group's `value` and `onChange`, roving tab index) reaches the buttons through React context, which works across portals.

Collecting these buttons would cost more than it gives: a collected child does not mount, so its host element is not in the DOM and native events bound on it (`<mui-button (click)>`) never fire.

Decision for such parents: the children mount themselves (no collector). Each child registers its host element with the parent's `GroupItems` (found through DI, so buttons inside other components count too) and adds its position class from MUI's `buttonGroupClasses` / `toggleButtonGroupClasses` to `className` (`material/src/internal/group-position.ts`). Positions follow DOM order; the parent's `contentChildren` of an item token only signals moves made by `@for`. The MUI styles target these classes, so the result is the same as in React.

Also fixed in stage 5: a collectable child that mounts itself (no parent collecting it) now renders its projected content; before, the content stayed in the unused `<ng-template #content>`.
