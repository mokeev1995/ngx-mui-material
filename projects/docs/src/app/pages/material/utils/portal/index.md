`mui-portal` renders its content into another DOM node (the body by default) instead of in place.

MUI documentation: <https://mui.com/material-ui/react-portal/>.

## Basic

{{ NgDocActions.demo('PortalBasicDemo') }}

## Angular specifics

- `container` is an element (or a function that returns one); `disablePortal` keeps the content in place.
- Angular events and injection still follow the Angular tree, not the DOM position.

## Accessibility

Moving content in the DOM changes the reading order: keep related controls together.

## API

`MuiPortal`. React API: <https://mui.com/material-ui/api/portal/>.
