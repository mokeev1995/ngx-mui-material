Typography renders text in one of the theme's styles, with the right semantic element.

MUI documentation: <https://mui.com/material-ui/typography/>.

## Types

`variant` picks one of the theme's typography styles; each maps to a semantic element (`h1`–`h6`, `p` …).

{{ NgDocActions.demo('TypographyTypesDemo') }}

## Component prop

`component` changes the element without changing the look.

{{ NgDocActions.demo('TypographyComponentDemo') }}

## Alignment and wrapping

`align`, `gutterBottom`, `noWrap`, `color` and `sx` for the usual adjustments.

{{ NgDocActions.demo('TypographyLayoutDemo') }}

## Playground

{{ NgDocActions.playground('TypographyPlayground') }}

## Angular specifics

Headings in a page of documents use `mui-typography` with a `component` that matches the document outline. Changing the styles themselves is a theme matter (the Theming guide).

## Accessibility

Pick the element for the structure, and the `variant` for the look: `component="h2"` with `variant="h5"` keeps the outline right.

## API

`MuiTypography`. React API: <https://mui.com/material-ui/api/typography/>.
