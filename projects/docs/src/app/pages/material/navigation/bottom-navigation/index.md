`mui-bottom-navigation` is a bar of 3 to 5 top-level destinations for small screens. It is MUI's `BottomNavigation`; each destination is a `mui-bottom-navigation-action`.

MUI documentation: <https://mui.com/material-ui/react-bottom-navigation/>.

## Basic

`[(value)]` holds the `value` of the selected action. The icon is an `<ng-template #icon>` inside the action.

{{ NgDocActions.demo('BottomNavigationBasicDemo') }}

## Labels

Without `showLabels` only the selected action shows its label.

{{ NgDocActions.demo('BottomNavigationNoLabelsDemo') }}

## Router integration

Each action is a link; `value` of the navigation follows the current URL. See [Router links](/integration/router-links).

{{ NgDocActions.demo('BottomNavigationRouterDemo') }}

## Fixed positioning

Pin the bar to the bottom with `position: fixed` in `sx`; here it is pinned inside a demo box.

{{ NgDocActions.demo('BottomNavigationFixedDemo') }}

## Playground

{{ NgDocActions.playground('BottomNavigationPlayground') }}

## Angular specifics

- The actions are collected by the navigation (ADR 0004): it gives each its `selected` state and click handler, so put them directly in `mui-bottom-navigation`; `@for` and `@if` work.
- A collected action has no `reactSlot`: give the icon as `<ng-template #icon>` (or the `icon` input as a string).
- For a fixed bar at the bottom of the page, position it with `sx` (`position: 'fixed', bottom: 0, left: 0, right: 0`).

## Accessibility

Every action needs a `label`, even when `showLabels` is off: it is the accessible name.

## API

`MuiBottomNavigation`, `MuiBottomNavigationAction`. React API: <https://mui.com/material-ui/api/bottom-navigation/>.
