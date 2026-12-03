`mui-popover` is a surface anchored to an element or to a position; it closes on a click outside or on Escape.

MUI documentation: <https://mui.com/material-ui/react-popover/>.

## Basic

{{ NgDocActions.demo('PopoverBasicDemo') }}

## Anchor playground

{{ NgDocActions.demo('PopoverAnchorPlaygroundDemo') }}

## Mouse over interaction

{{ NgDocActions.demo('PopoverHoverDemo') }}

## Angular specifics

- `anchorEl` takes an element. For a wrapper take it from the template reference: `<mui-button #anchor>` and `[anchorEl]="anchor.react.ref()"`.
- `anchorOrigin` is the point of the anchor, `transformOrigin` the point of the popover that meets it.
- `anchorReference="anchorPosition"` anchors it to coordinates.
- Handle `(closed)` to close it.

## Accessibility

A popover is a modal surface: focus moves into it and returns on close. Give it an accessible name when it is not a plain tip.

## API

`MuiPopover`. React API: <https://mui.com/material-ui/api/popover/>.
