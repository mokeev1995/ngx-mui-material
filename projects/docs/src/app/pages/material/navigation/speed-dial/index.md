A speed dial is a floating action button that opens a short list of related actions. `mui-speed-dial` is MUI's `SpeedDial`; its actions are `mui-speed-dial-action`s and the icon of its button is a `mui-speed-dial-icon`.

MUI documentation: <https://mui.com/material-ui/react-speed-dial/>.

## Basic

The dial opens on hover or focus. `ariaLabel` is required. The action's tooltip is its `title` and its icon is an `<ng-template #icon>`; put the dial in a positioned container (`sx` with `position: absolute`).

{{ NgDocActions.demo('SpeedDialBasicDemo') }}

## Controlled

`[open]` makes the dial controlled: `(opened)` and `(closed)` tell you when MUI wants it open or closed, with the reason as the value. `direction` is `up`, `down`, `left` or `right`.

{{ NgDocActions.demo('SpeedDialControlledDemo') }}

## Persistent tooltips

Give an action `[slotProps]="{ tooltip: { open: true } }"` to keep its tooltip visible while the dial is open.

{{ NgDocActions.demo('SpeedDialTooltipOpenDemo') }}

## Custom open icon

`mui-speed-dial-icon` takes `icon` and `openIcon`: the first is shown when the dial is closed, the second when it is open.

{{ NgDocActions.demo('SpeedDialOpenIconDemo') }}

## Direction

`direction` is `up`, `down`, `left` or `right`: the actions open that way from the button.

{{ NgDocActions.demo('SpeedDialDirectionDemo') }}

## Playground

{{ NgDocActions.playground('SpeedDialPlayground') }}

## Angular specifics

- The actions are collected by `mui-speed-dial` (ADR 0004): it gives each its `open` state, its delay and the position of its tooltip. Put `mui-speed-dial-action` directly in the dial; `@for` and `@if` work, and `(click)` fires.
- A `mui-speed-dial-icon` in the dial is its `icon`: MUI hands it the open state so it can turn into the `openIcon`. Without it use the `icon` input of the dial.
- The tooltip text of an action is the DOM attribute `title` (`MUI_DOM_ATTRIBUTES`), as MUI's `title`; a collected action has no `reactSlot`, so give its icon as `<ng-template #icon>` or the `icon` input as a string.
- Not yet in the demos: the SpeedDial with a backdrop.

## Accessibility

The dial's button is labelled by `ariaLabel`; the actions are `role="menuitem"` of a `role="menu"` with arrow-key navigation. Every action needs a `title`: the tooltip is its accessible name.

## API

`MuiSpeedDial`, `MuiSpeedDialAction`, `MuiSpeedDialIcon`. React API: <https://mui.com/material-ui/api/speed-dial/>.
