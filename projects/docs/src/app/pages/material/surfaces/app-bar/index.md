The app bar shows the title and actions of the page. `mui-app-bar` renders MUI's `AppBar`, `mui-toolbar` its `Toolbar`.

MUI documentation: <https://mui.com/material-ui/react-app-bar/>.

## Basic app bar

`mui-app-bar` is the bar; `mui-toolbar` lays its content out in a row with the right padding and height.

{{ NgDocActions.demo('AppBarBasicDemo') }}

## Color

`color` is `primary`, `secondary`, `default`, `inherit` or `transparent`.

{{ NgDocActions.demo('AppBarColorsDemo') }}

## Dense

`variant="dense"` on the toolbar makes the bar lower.

{{ NgDocActions.demo('AppBarDenseDemo') }}

## Fixed placement

`position="fixed"` pins the bar to the viewport; here it is pinned to a demo box that has its own `transform`.

{{ NgDocActions.demo('AppBarFixedDemo') }}

## Hide on scroll

The bar slides away while the content scrolls down and comes back on scrolling up: a scroll listener drives `mui-slide`.

{{ NgDocActions.demo('AppBarHideOnScrollDemo') }}

## Back to top

A floating button appears after scrolling and returns to the top; `mui-zoom` animates it.

{{ NgDocActions.demo('AppBarBackToTopDemo') }}

## Playground

{{ NgDocActions.playground('AppBarPlayground') }}

## Angular specifics

- `position` defaults to `fixed`: the bar sticks to the viewport. Use `static` or `sticky` inside a demo or a page section.
- `mui-toolbar` can be used alone, for example inside a `mui-paper`.

## Accessibility

An app bar is a `header`; put the main navigation in a `nav` inside it and give icon buttons an `aria-label`.

## API

`MuiAppBar`, `MuiToolbar`. React API: <https://mui.com/material-ui/api/app-bar/>, <https://mui.com/material-ui/api/toolbar/>.
