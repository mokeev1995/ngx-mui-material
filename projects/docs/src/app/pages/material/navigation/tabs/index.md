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

## Icons

Give the icon as `<ng-template #icon>` inside the tab; `iconPosition` is `top`, `bottom`, `start` or `end`.

{{ NgDocActions.demo('TabsIconsDemo') }}

## Router integration

Nav tabs: each tab is a link, and `value` follows the current URL. `muiRouterLink` is in `ngx-mui-material/router`; see [Router links](/integration/router-links).

{{ NgDocActions.demo('TabsRouterDemo') }}

## Playground

{{ NgDocActions.playground('TabsPlayground') }}

## Angular specifics

- The tabs are collected by `mui-tabs` (ADR 0004): it gives each its `selected` state and the change handler, so put `mui-tab` directly in `mui-tabs`; `@for` and `@if` work. A `mui-tab` outside `mui-tabs` throws in React: MUI's tab needs its tabs.
- A collected tab has no `reactSlot`: give the icon as `<ng-template #icon>` (or the `icon` input as a string).
- `aria-label` and `aria-labelledby` of `mui-tabs` go to the tab list, as in MUI.
- Not yet in the demos: nav tabs with router links (see the Router guide, stage 18) and the animated indicator of the experimental API.

## Accessibility

MUI gives the list `role="tablist"` and the tabs `role="tab"` with `aria-selected`, and moves between tabs with the arrow keys. Name the tablist with `aria-label` and tie each panel to its tab with `aria-labelledby`.

## API

`MuiTabs`, `MuiTab`, `MuiTabScrollButton`. React API: <https://mui.com/material-ui/api/tabs/>.
