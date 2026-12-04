Tabs switch between views of the same level without leaving the page. `mui-tabs` is MUI's `Tabs`; each tab is a `mui-tab`. `mui-tab-scroll-button` is the arrow button of scrollable tabs, for custom `slots`.

MUI documentation: <https://mui.com/material-ui/react-tabs/>.

## Basic

`[(value)]` holds the `value` of the selected tab; without a `value` a tab's index is used. Show the panel yourself (`@switch` on the value).

{{ NgDocActions.demo('TabsBasicDemo') }}

## Colors and disabled tabs

`textColor` and `indicatorColor` take `primary` or `secondary`; a `[disabled]` tab cannot be selected.

{{ NgDocActions.demo('TabsColoredDemo') }}

## Full width and centered

`variant="fullWidth"` spreads the tabs over the width; `[centered]` centers them.

{{ NgDocActions.demo('TabsVariantsDemo') }}

## Scrollable

`variant="scrollable"` keeps the tabs on one row; `scrollButtons="auto"` shows the arrows only when they are needed.

{{ NgDocActions.demo('TabsScrollableDemo') }}

## Vertical

{{ NgDocActions.demo('TabsVerticalDemo') }}

## Wrapped labels

`[wrapped]="true"` lets a long label break onto a second line instead of being cut off.

{{ NgDocActions.demo('TabsWrappedDemo') }}

## Icons

Give the icon as `<ng-template #icon>` inside the tab; `iconPosition` is `top`, `bottom`, `start` or `end`.

{{ NgDocActions.demo('TabsIconsDemo') }}

## Router integration

Nav tabs: each tab is a link, and `value` follows the current URL. `muiRouterLink` is in `ngx-mui-material/router`; see [Router links](/integration/router-links).

{{ NgDocActions.demo('TabsRouterDemo') }}

## Experimental API

`mui-tab-context`, `mui-tab-list` and `mui-tab-panel` are MUI's experimental `@mui/lab` API for tabs: a context holds the selected value, a list shows the tabs and each panel shows its content when its value is selected. They live in the lab package of MUI, so they need `@mui/lab` and are imported from `ngx-mui-material/lab`; the tabs are the same `mui-tab`. `[(value)]` on `mui-tab-context` holds the value of the selected tab; each `mui-tab` and its `mui-tab-panel` share one `value`.

{{ NgDocActions.demo('TabsLabDemo') }}

- `mui-tab-list` writes the chosen value back into the context. It also has a `(changed)` output with the new value and takes the inputs of `mui-tabs` (`variant`, `orientation`, `centered`, `scrollButtons`, …) except `value`.
- The list renders its `mui-tab` children itself and gives each the `id` and `aria-controls` of its panel (ADR 0004).
- A panel renders its content only while its value is selected; `[keepMounted]="true"` keeps it in the DOM (hidden) otherwise.
- The context shows no element of its own, and `mui-tab-list` and `mui-tab-panel` need it as an ancestor.

## Playground

{{ NgDocActions.playground('TabsPlayground') }}

## Angular specifics

- The tabs are collected by `mui-tabs` (ADR 0004): it gives each its `selected` state and the change handler, so put `mui-tab` directly in `mui-tabs`; `@for` and `@if` work. A `mui-tab` outside `mui-tabs` throws in React: MUI's tab needs its tabs.
- A collected tab has no `reactSlot`: give the icon as `<ng-template #icon>` (or the `icon` input as a string).
- `aria-label` and `aria-labelledby` of `mui-tabs` go to the tab list, as in MUI.

## Accessibility

MUI gives the list `role="tablist"` and the tabs `role="tab"` with `aria-selected`, and moves between tabs with the arrow keys. Name the tablist with `aria-label` and tie each panel to its tab with `aria-labelledby`. Put `id` and `aria-controls` on each `mui-tab` as attributes (`[attr.id]`, `[attr.aria-controls]`).

{{ NgDocActions.demo('TabsAccessibleDemo') }}

## API

`MuiTabs`, `MuiTab`, `MuiTabScrollButton`, `MuiTabContext`, `MuiTabList`, `MuiTabPanel`. React API: <https://mui.com/material-ui/api/tabs/>.
