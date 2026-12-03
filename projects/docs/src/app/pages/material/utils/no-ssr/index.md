`mui-no-ssr` renders its content only in the browser, after the first render; on the server the `fallback` shows instead.

MUI documentation: <https://mui.com/material-ui/react-no-ssr/>.

## Basic

{{ NgDocActions.demo('NoSsrBasicDemo') }}

## Deferring and a fallback

{{ NgDocActions.demo('NoSsrFallbackDemo') }}

## Playground

{{ NgDocActions.playground('NoSsrPlayground') }}

## Angular specifics

- `fallback` is a string or `<ng-template reactSlot="fallback">`.
- `defer` waits for the first paint before mounting the content.
- Angular's own `@defer (on viewport)` is often a better fit for Angular content; use `mui-no-ssr` for React-side content.

## Accessibility

Content missing from the server HTML is invisible to crawlers and to readers without scripts.

## API

`MuiNoSsr`. React API: <https://mui.com/material-ui/api/no-ssr/>.
