`mui-css-baseline` resets browser styles and applies the theme background and typography to the page; `mui-scoped-css-baseline` does it for its content only; `mui-global-styles` adds any global CSS.

MUI documentation: <https://mui.com/material-ui/react-css-baseline/>.

## Scoped baseline

{{ NgDocActions.demo('CssBaselineScopedDemo') }}

## Global styles

{{ NgDocActions.demo('CssBaselineGlobalStylesDemo') }}

## Playground

{{ NgDocActions.playground('CssBaselinePlayground') }}

## Angular specifics

- For the whole app prefer `withCssBaseline()` in `provideMui()`: it sits inside the theme in any argument order. This documentation app uses it.
- `mui-css-baseline` and `mui-global-styles` render no element.
- `mui-global-styles` takes the `styles` prop: an object, a string or a function of the theme.

## Accessibility

The baseline sets readable defaults (font smoothing, box sizing); it changes no semantics.

## API

`MuiCssBaseline, MuiScopedCssBaseline, MuiGlobalStyles`. React API: <https://mui.com/material-ui/api/css-baseline/>.
