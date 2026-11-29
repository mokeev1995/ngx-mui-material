A divider is a thin line that groups content. Dividers inside lists (`List`, `ListItem`) come with the list wrappers (stage 11).

MUI documentation: <https://mui.com/material-ui/react-divider/>.

## Variants

`fullWidth` (the default), `inset` and `middle`.

{{ NgDocActions.demo('DividerVariantsDemo') }}

## Divider with text

Projected text sits in the line; `textAlign` moves it.

{{ NgDocActions.demo('DividerTextDemo') }}

## Vertical divider

`orientation="vertical"` with `flexItem` inside a flex row.

{{ NgDocActions.demo('DividerVerticalDemo') }}

## Playground

{{ NgDocActions.playground('DividerPlayground') }}

## Angular specifics

A horizontal divider renders an `<hr>`; with text or vertical it is a `div` with `role="separator"`.

## Accessibility

A divider is a separator, so assistive technology announces it as one. Set `role="presentation"` when it is only decoration.

## API

`MuiDivider`. React API: <https://mui.com/material-ui/api/divider/>.
