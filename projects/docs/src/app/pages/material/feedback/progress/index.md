Progress indicators show that something is happening. `mui-circular-progress` and `mui-linear-progress` render MUI's `CircularProgress` and `LinearProgress`: indeterminate while the duration is unknown, determinate when you know the share done.

MUI documentation: <https://mui.com/material-ui/react-progress/>.

## Circular

Indeterminate by default. `color` picks the palette color (`inherit` follows the text color), `size` sets the diameter.

{{ NgDocActions.demo('ProgressBasicDemo') }}

## Determinate

`variant="determinate"` with `[value]` from 0 to 100, for both shapes.

{{ NgDocActions.demo('ProgressDeterminateDemo') }}

## With a label

The label is your own element: place the text over the circle, or next to the bar.

{{ NgDocActions.demo('ProgressLabelDemo') }}

## Linear

`indeterminate`, `buffer` (`value` and `valueBuffer`) and `query` (an indeterminate bar that runs the other way).

{{ NgDocActions.demo('ProgressLinearDemo') }}

## Not covered

The MUI page also has an interactive example with a floating action button and a delayed appearance. Both are ordinary compositions of the parts shown here and the Fab wrapper.

## Delay

Show a progress indicator only after a delay, so that fast operations do not flash it.

{{ NgDocActions.demo('ProgressDelayDemo') }}

## Interactive integration

A button that shows a spinner around it while a task runs; the spinner is placed over the button.

{{ NgDocActions.demo('ProgressInteractiveDemo') }}

## Playground

{{ NgDocActions.playground('ProgressPlayground') }}

## Angular specifics

- Both components are display-only: there is no output. Drive `value` from a signal.
- Zoneless change detection updates the bar when the signal changes; no `NgZone` is needed for timers.

## Accessibility

The root has `role="progressbar"`, and a determinate indicator reports `aria-valuenow`. An indicator has no text of its own: give it a name with `aria-label` (or `aria-labelledby`).

## API

`MuiCircularProgress`, `MuiLinearProgress`. React API: <https://mui.com/material-ui/api/circular-progress/>, <https://mui.com/material-ui/api/linear-progress/>.
