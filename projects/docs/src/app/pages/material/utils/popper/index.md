`mui-popper` positions its content next to an anchor with Popper.js. Unlike a popover it has no backdrop and does not trap focus.

MUI documentation: <https://mui.com/material-ui/react-popper/>.

## Basic

{{ NgDocActions.demo('PopperBasicDemo') }}

## Positioning

{{ NgDocActions.demo('PopperPlacementDemo') }}

## Transitions

{{ NgDocActions.demo('PopperTransitionDemo') }}

## Virtual element

`anchorEl` accepts any object with `getBoundingClientRect()`, for example the current text selection.

{{ NgDocActions.demo('PopperVirtualElementDemo') }}

## Angular specifics

- `anchorEl` works as in `mui-popover`; `placement` picks the side.
- The `transition` prop is not available: it needs a render function as children. Put a `mui-fade` or `mui-grow` inside the popper and keep the popper mounted (`keepMounted`) so the exit transition can finish.
- Content renders in a portal on the body.

## Accessibility

A popper adds no semantics: give the content a role and link it to the anchor with `aria-describedby` when it describes it.

## API

`MuiPopper`. React API: <https://mui.com/material-ui/api/popper/>.
