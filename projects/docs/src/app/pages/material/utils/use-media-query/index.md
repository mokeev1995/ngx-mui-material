`muiMediaQuery()` is a signal that tells whether a CSS media query matches: the Angular counterpart of MUI's `useMediaQuery`.

MUI documentation: <https://mui.com/material-ui/react-use-media-query/>.

## Basic

{{ NgDocActions.demo('UseMediaQueryBasicDemo') }}

## Using the theme breakpoints

{{ NgDocActions.demo('UseMediaQueryThemeDemo') }}

## Angular specifics

- Call it in an injection context (a field initializer). Pass a query string or a function of the theme; the query follows theme changes.
- On the server the signal is `false`; the first browser value is read synchronously, so there is no flash of the wrong state after hydration beyond what the server rendered.
- The listener is removed when the component is destroyed.

## Accessibility

Use media queries for layout; do not hide content from assistive technology by a screen size.

## API

`muiMediaQuery()`.
