# 0004 — Components that inspect or structure their children: collected children

**Status:** Accepted · 2026-11-28 · Spikes S3, S7, S9 · **open question Q10**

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

## Open question Q10

A collected child must compute its props (inputs → props, outputs → callbacks, `contributeReactProps` contributions such as `MuiDomAttributes`) **without mounting**. `ngx-react-interop@1.0.0` has no public API for that (`mapComponent` and `injectContributedProps` are internal). Options:

1. **Preferred:** add `injectReactProps(Component, options)` (the bridge mapping without `renderReactBridge`) to `ngx-react-interop` 1.1 — a change in the sibling repository, **only with the user's agreement**.
2. Fallback: reimplement the mapping in our core (`reflectComponentType` + signals); contributions from directives would not reach collected children.

Until decided, stage 2 implements the collector with option 2 behind `ɵcollectableChild()` so switching later is local.

## Consequences

- Natural Angular syntax (`<mui-tabs><mui-tab label="A" /></mui-tabs>`) for every MUI composition.
- Collected children are created even when not projected; their host elements are not in the DOM.
