Typography renders text in one of the theme's styles, with the right semantic element.

MUI documentation: <https://mui.com/material-ui/typography/>.

## Types

`variant` picks one of the theme's typography styles; each maps to a semantic element (`h1`–`h6`, `p` …).

{{ NgDocActions.demo('TypographyTypesDemo') }}

## Component prop

`component` changes the element without changing the look.

{{ NgDocActions.demo('TypographyComponentDemo') }}

## Variant mapping

`variantMapping` says which HTML element each variant renders; the default maps `h1`–`h6` to headings and `body1` to `p`. Use `component` to override one element only.

{{ NgDocActions.demo('TypographyVariantMappingDemo') }}

## Alignment and wrapping

`align`, `gutterBottom`, `noWrap`, `color` and `sx` for the usual adjustments.

{{ NgDocActions.demo('TypographyLayoutDemo') }}

## Playground

{{ NgDocActions.playground('TypographyPlayground') }}

## Theme

The typography variants (fonts, sizes, weights) come from the theme: set them in `typography` of the theme you pass to `withMuiTheme`. See [Theming](/customization/theming).

## Angular specifics

Headings in a page of documents use `mui-typography` with a `component` that matches the document outline. Changing the styles themselves is a theme matter (the Theming guide).

## Accessibility

Pick the element for the structure, and the `variant` for the look: `component="h2"` with `variant="h5"` keeps the outline right.

## API

`MuiTypography`. React API: <https://mui.com/material-ui/api/typography/>.
