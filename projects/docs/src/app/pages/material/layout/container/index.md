`mui-container` centres the content horizontally and limits its width.

MUI documentation: <https://mui.com/material-ui/react-container/>.

## Fluid

{{ NgDocActions.demo('ContainerBasicDemo') }}

## Fixed

{{ NgDocActions.demo('ContainerFixedDemo') }}

## Breakpoints

`maxWidth` caps the width at a breakpoint: `xs`, `sm`, `md`, `lg`, `xl`.

{{ NgDocActions.demo('ContainerBreakpointsDemo') }}

## Playground

{{ NgDocActions.playground('ContainerPlayground') }}

## Angular specifics

- `maxWidth` picks the breakpoint the width is capped at; `false` removes the cap.
- `fixed` sets the width to the current breakpoint instead of growing smoothly.
- `disableGutters` removes the side padding.

## Accessibility

A container is a plain `div`; it adds no landmarks.

## API

`MuiContainer`. React API: <https://mui.com/material-ui/api/container/>.
