Breadcrumbs show where the current page sits in a hierarchy. `mui-breadcrumbs` is MUI's `Breadcrumbs`; its items are `mui-link` and `mui-typography` placed directly in it.

MUI documentation: <https://mui.com/material-ui/react-breadcrumbs/>.

## Basic

Links lead up the hierarchy; the last item is plain text for the current page.

{{ NgDocActions.demo('BreadcrumbsBasicDemo') }}

## Separator

`separator` takes a string (or an `<ng-template reactSlot="separator">`).

{{ NgDocActions.demo('BreadcrumbsSeparatorDemo') }}

## Collapsed path

`maxItems` hides the middle of a long path behind a button; `itemsBeforeCollapse` and `itemsAfterCollapse` set how many items stay visible at each end.

{{ NgDocActions.demo('BreadcrumbsCollapsedDemo') }}

## Items from data

`@for` and `@if` add and remove items; the separators follow.

{{ NgDocActions.demo('BreadcrumbsItemsDemo') }}

## Router integration

`mui-link` items take `muiRouterLink` as well: the item renders an `<a href>` and navigates through the router. See [Router links](/integration/router-links).

{{ NgDocActions.demo('BreadcrumbsRouterDemo') }}

## Customization

`sx` styles the list; the separator is a string or a template.

{{ NgDocActions.demo('BreadcrumbsCustomizationDemo') }}

## Playground

{{ NgDocActions.playground('BreadcrumbsPlayground') }}

## Angular specifics

- The items are collected by the breadcrumbs (ADR 0004), so they can be separated and collapsed. Only `mui-link` and `mui-typography` placed directly in `mui-breadcrumbs` become items; anything else in it is not rendered.
- A collected item has no host element in the DOM, so only `(click)` works on it; address links with `href`.

## Accessibility

The breadcrumbs render a `nav` with an ordered list. Give it an `aria-label`; the last item is the current page.

## API

`MuiBreadcrumbs`, `MuiLink`, `MuiTypography`. React API: <https://mui.com/material-ui/api/breadcrumbs/>.
