`mui-click-away-listener` emits `(clickAway)` when the user clicks or touches outside its content.

MUI documentation: <https://mui.com/material-ui/react-click-away-listener/>.

## Basic

{{ NgDocActions.demo('ClickAwayListenerBasicDemo') }}

## Leading edge

{{ NgDocActions.demo('ClickAwayListenerLeadingEdgeDemo') }}

## Playground

{{ NgDocActions.playground('ClickAwayListenerPlayground') }}

## Angular specifics

- `mouseEvent` and `touchEvent` choose the DOM events to listen to (`onMouseDown`, `onTouchStart` react on the leading edge); `false` turns one off.
- The content is the area that counts as "inside"; the listener adds no element.
- A portal child of the content (a popover) also counts as inside unless `disableReactTree` is set.

## Accessibility

The listener only reacts to pointer events: keep a keyboard way to close what it closes (the Escape key).

## API

`MuiClickAwayListener`. React API: <https://mui.com/material-ui/api/click-away-listener/>.
