`mui-collapse`, `mui-fade`, `mui-grow`, `mui-slide` and `mui-zoom` animate their content in and out with `in`.

MUI documentation: <https://mui.com/material-ui/transitions/>.

## Collapse

{{ NgDocActions.demo('TransitionsCollapseDemo') }}

## Horizontal collapse

{{ NgDocActions.demo('TransitionsCollapseHorizontalDemo') }}

## Fade

{{ NgDocActions.demo('TransitionsFadeDemo') }}

## Grow

{{ NgDocActions.demo('TransitionsGrowDemo') }}

## Slide

{{ NgDocActions.demo('TransitionsSlideDemo') }}

## Zoom

{{ NgDocActions.demo('TransitionsZoomDemo') }}

## Playground

{{ NgDocActions.playground('TransitionsPlayground') }}

## Angular specifics

- `in` is the state; `appear` (on by default) animates the first render; `unmountOnExit` removes the content after the exit.
- `timeout` and `easing` tune the animation; outputs `entered`, `exited`, `enterStart`, `exitStart`, `entering` and `exiting` report the phases.
- Except `mui-collapse`, which has its own element, the transitions style a block-level `<span>` around the projected content.
- `mui-slide` takes `direction` and an optional `container`.

## Accessibility

Animations respect `prefers-reduced-motion` only where MUI does; keep essential information outside of transitions that hide it.

## API

`MuiCollapse, MuiFade, MuiGrow, MuiSlide, MuiZoom`.
