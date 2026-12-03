`mui-box` is MUI's `Box`: a `div` that takes style shortcuts through `sx`. Use it as a wrapper for spacing, colors and one-off layout.

MUI documentation: <https://mui.com/material-ui/react-box/>.

## The `sx` prop

{{ NgDocActions.demo('BoxBasicDemo') }}

## Another element

{{ NgDocActions.demo('BoxComponentDemo') }}

## Playground

{{ NgDocActions.playground('BoxPlayground') }}

## Angular specifics

- `sx` takes theme-aware shortcuts (`p`, `bgcolor`, `borderRadius`).
- `component` changes the rendered element.
- Content is projected into the box. `component` is a string with the tag name.

## Accessibility

A box has no semantics: choose `component` to match the content.

## API

`MuiBox`. React API: <https://mui.com/material-ui/api/box/>.
