A tooltip is a short hint that shows when an element is hovered or focused.

MUI documentation: <https://mui.com/material-ui/react-tooltip/>.

## Basic tooltip

`title` is the text; the projected content is what shows it on hover and focus.

{{ NgDocActions.demo('TooltipBasicDemo') }}

## Positioned tooltips

`placement` takes twelve positions.

{{ NgDocActions.demo('TooltipPositionedDemo') }}

## Arrow

`arrow` adds a pointer to the anchor.

{{ NgDocActions.demo('TooltipArrowDemo') }}

## Controlled tooltips

`open` with `(opened)` and `(closed)` lets you decide when it shows.

{{ NgDocActions.demo('TooltipControlledDemo') }}

## Variable width

The title is a string, or a template for markup. Long text wraps by itself.

{{ NgDocActions.demo('TooltipVariableWidthDemo') }}

## Follow cursor

`followCursor` anchors the tooltip to the pointer.

{{ NgDocActions.demo('TooltipFollowCursorDemo') }}

## Delay

`enterDelay`, `leaveDelay` and `enterNextDelay` in milliseconds.

{{ NgDocActions.demo('TooltipDelayDemo') }}

## Disabled elements

A disabled control emits no events, so the tooltip would never open. The anchor around the content takes the events instead.

{{ NgDocActions.demo('TooltipDisabledDemo') }}

## Transitions

`slotProps.transition` passes props to the transition, e.g. `timeout`. A replacement transition component is a React component and goes in `slots.transition`.

{{ NgDocActions.demo('TooltipTransitionsDemo') }}

## Triggers

By default a tooltip opens on hover and focus. `disableHoverListener`, `disableFocusListener` and `disableTouchListener` turn triggers off; for a click bind `open` yourself.

{{ NgDocActions.demo('TooltipTriggersDemo') }}

## Distance from anchor

The offset modifier of the popper moves the tooltip: the first number slides it along the edge, the second changes the distance.

{{ NgDocActions.demo('TooltipDistanceDemo') }}

## Customization

`slotProps.tooltip` and `slotProps.arrow` take `sx`, so the look of a tooltip is set without a theme override.

{{ NgDocActions.demo('TooltipCustomizationDemo') }}

## Playground

{{ NgDocActions.playground('TooltipPlayground') }}

## Angular specifics

MUI needs one measurable child it can attach to, so `mui-tooltip` wraps its content in an inline-block `<span>` (the anchor); it is always `display: inline-block`, so a full-width child shrinks to its content. `id`, `aria-label` and the other DOM attributes of `mui-tooltip` go on that span; `title` is the tooltip text. The title is a string or `<ng-template reactSlot="title">`.

## Accessibility

The tooltip is shown on focus as well as on hover, and it is hidden with Escape. A string title labels the anchor (`aria-label`), unless `describeChild` makes it a description; a template title does not, so an icon-only control needs its own `aria-label`. Do not put anything that needs a click inside.

## API

`MuiTooltip`. React API: <https://mui.com/material-ui/api/tooltip/>.
