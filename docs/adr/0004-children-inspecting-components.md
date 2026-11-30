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

## Addendum (stage 11): lists and tables, boundaries, clicks

- **Several kinds of child, one collector.** `mui-list` collects `mui-list-item`, `mui-list-item-button`, `mui-list-subheader` and `mui-divider`; each provides a `LIST_CHILD` token, so the list reads them all with one `contentChildren(LIST_CHILD, { descendants: true })` and renders them in template order. Tables collect in three levels (table → head/body/footer → rows → cells and pagination), each with its own collector and child token (`internal/table-collector.ts`). A part that is both a child and a parent (`mui-table-row`) injects its parent's collector and provides its own.
- **Boundaries.** `ɵcollectableChild` injects its collector with `skipSelf`, so a child can provide the token itself (`{ provide: LIST_COLLECTOR, useValue: null }`) to keep what is inside its content from registering with the outer parent: a `mui-list-item-button` inside a `mui-list-item` mounts itself, a `mui-list` inside it collects its own rows.
- **Clicks.** A collected child's host is not in the DOM, so `(click)` on it used to be silent. `ɵcollectableChild` now passes the React `onClick` of the rendered element on to the host as a `click` event (only while collected; a child that mounts itself gets the real one). Other native events are still not forwarded.
- **Probing the content** (an empty child shows MUI's fallback, as an Avatar does) is opt-in: `probe: true`. Without it the content template is always rendered and no view is created to look at it.
- **No `reactSlot`.** `reactSlot` finds its bridge through the DOM, and a collected child has none: a slot of a collected child is an `<ng-template #name>` read with `contentChild` and passed as a prop (`mui-list-item`: `#secondaryAction`).
- **Limitations.** Whatever sits directly in a collecting parent and is not one of its collected children is not rendered (a `Collapse` between list rows, a table row that is not in a body); put it inside a row or item.

## Addendum (stage 14): items that are other wrappers

`mui-breadcrumbs` takes its items from wrappers that are useful on their own: `mui-link` and `mui-typography`. Both are collectable children (`BREADCRUMBS_COLLECTOR`, shared `BREADCRUMBS_CHILD` token for template order), provide the collector as `null` for their own content, and mount themselves when no breadcrumbs collect them, as `mui-avatar` does in an avatar group. `mui-bottom-navigation` collects `mui-bottom-navigation-action` the same way (one kind of child, so `contentChildren(MuiBottomNavigationAction)`). Collector tokens live in `material/src/internal/`: a token in the parent's file made the child import the parent and the parent import the child. Anything else placed directly in breadcrumbs is not rendered.

## Addendum (stage 15): several collectors for one parent, aliases

- **A parent with a part that is not a list of rows.** `mui-stepper` collects its steps and, with a second collector, its connector: MUI takes the connector as a `connector` prop and clones it, so `mui-step-connector` registers with `STEPPER_CONNECTOR_COLLECTOR` and the stepper passes `createElement(connector.component, connector.props())`. `mui-speed-dial-icon` does the same for the dial's `icon` (MUI hands that icon the `open` state). The parent provides both collectors; each child uses one.
- **One collector under two tokens.** `mui-menu` and `mui-menu-list` provide `LIST_COLLECTOR` and `{ provide: SELECT_COLLECTOR, useExisting: LIST_COLLECTOR }`: `mui-menu-item` (a select's option) and `mui-divider` / `mui-list-subheader` (list rows) end up in one collector and render in template order (`mui-menu-item` also provides `LIST_CHILD`).
- **Child and parent.** `mui-step` is a child of the stepper and the parent of its label, button and content (`STEP_COLLECTOR`, `STEP_CHILD`), like `mui-table-row`; it has no content template, its React children are its collected parts. MUI's `Stepper` reads whether a `StepButton` is among them to become a tab list: the collected elements are real `StepButton`s, so that works.
- **A child that cannot mount alone.** MUI's `Tab` needs the roving tab index of `Tabs`: a `mui-tab` outside `mui-tabs` throws in React. Its contract is tested inside `mui-tabs`.
