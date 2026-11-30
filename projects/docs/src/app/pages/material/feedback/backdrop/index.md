A backdrop dims the page behind something that needs focus, such as a dialog or a loading indicator. `mui-backdrop` renders MUI's `Backdrop`; its content (a progress circle, a message) is centered over the dimmed layer.

MUI documentation: <https://mui.com/material-ui/react-backdrop/>.

## Simple backdrop

`[open]` shows it. The backdrop covers the page, so a click on it (`(click)` on the host) is the natural place to close it.

{{ NgDocActions.demo('BackdropBasicDemo') }}

## Over a container

Backdrop is `position: fixed` by default. With `sx` set to `position: absolute` it covers only the nearest positioned ancestor, which is how you block one panel while it loads.

{{ NgDocActions.demo('BackdropContainerDemo') }}

## Playground

{{ NgDocActions.playground('BackdropPlayground') }}

## Angular specifics

- The backdrop is not a portal: it is positioned over the nearest positioned ancestor, so place it where you want it to cover, and raise `zIndex` through `sx` above the app bar when needed.
- It is hidden, not removed, while `open` is `false` (MUI fades it out).
- `invisible` keeps the click-catching layer but removes the dimming.

## Accessibility

A backdrop is not announced. If it blocks the page while something loads, put a labelled progress indicator in it (for example `mui-circular-progress` with an `aria-label`).

## API

`MuiBackdrop`. React API: <https://mui.com/material-ui/api/backdrop/>.
