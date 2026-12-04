A snackbar is a short message at the edge of the screen that goes away on its own. `mui-snackbar` renders MUI's `Snackbar`; `mui-snackbar-content` is the message bar it shows by default.

MUI documentation: <https://mui.com/material-ui/react-snackbar/>.

## Simple snackbar

`[open]`, `message` and `autoHideDuration` (milliseconds). `(closed)` reports why it wants to close: `timeout`, `clickaway` or `escapeKeyDown`; setting `open` to `false` is up to you. The `action` slot holds buttons.

{{ NgDocActions.demo('SnackbarBasicDemo') }}

## Position

`anchorOrigin` puts it at any corner or at the center of the top or bottom edge. The default is bottom left.

{{ NgDocActions.demo('SnackbarPositionedDemo') }}

## Consecutive snackbars

One snackbar shows one message. To show several in turn, keep them in a queue and open the next one when the previous finishes closing: `onExited` of the `transition` slot (`[slotProps]="{ transition: { onExited } }"`) fires at that moment.

{{ NgDocActions.demo('SnackbarConsecutiveDemo') }}

## With an alert

Put a `mui-alert` inside the snackbar for a colored message with an icon.

{{ NgDocActions.demo('SnackbarAlertDemo') }}

## Snackbar content

`mui-snackbar-content` is the bar a snackbar shows; it works on its own, for example as a static message on a page.

{{ NgDocActions.demo('SnackbarContentDemo') }}

## Not covered

MUI's page also shows custom transitions (`Slide`, `Grow`) and a snackbar that moves a floating action button. Transitions come with a later stage; the Fab wrapper already exists.

## Transitions

`slots.transition` takes a MUI transition (`Grow`, `Slide`, `Fade`) and `transitionDuration` its timing.

{{ NgDocActions.demo('SnackbarTransitionsDemo') }}

## Floating action button

A snackbar sits at the bottom; lift it with `sx` when a floating button occupies the corner.

{{ NgDocActions.demo('SnackbarFabDemo') }}

## Playground

Turn on `open` in the properties to see it.

{{ NgDocActions.playground('SnackbarPlayground') }}

## Angular specifics

- `mui-snackbar` is not a portal: it is `position: fixed` and sits where you place it in the template.
- `(closed)` also fires with `clickaway` when the user clicks anywhere else on the page. Ignore that reason, as the first demo does, when the message must stay until its time runs out.
- The timer pauses while the window is blurred or the pointer is over the snackbar (`disableWindowBlurListener` turns the former off).

## Accessibility

The default content has `role="alert"` and is announced by screen readers. Do not put the only way to finish a task in a snackbar that disappears; give an action the same effect elsewhere.

## API

`MuiSnackbar`, `MuiSnackbarContent`. React API: <https://mui.com/material-ui/api/snackbar/>, <https://mui.com/material-ui/api/snackbar-content/>.
