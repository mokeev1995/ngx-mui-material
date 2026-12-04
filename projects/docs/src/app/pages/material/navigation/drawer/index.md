A drawer is a panel that slides in from the edge of the screen, usually with navigation. `mui-drawer` is MUI's `Drawer`; `mui-swipeable-drawer` adds touch gestures.

MUI documentation: <https://mui.com/material-ui/react-drawer/>.

## Temporary drawer

The default `variant`. It is modal: show it with `[open]` and hide it on `(closed)`, which fires on a backdrop click or Escape and carries the reason.

{{ NgDocActions.demo('DrawerBasicDemo') }}

## Anchor

`anchor` is `left`, `right`, `top` or `bottom`.

{{ NgDocActions.demo('DrawerAnchorDemo') }}

## Permanent drawer

`variant="permanent"` is always visible and takes part in the page layout.

{{ NgDocActions.demo('DrawerPermanentDemo') }}

## Swipeable drawer

`mui-swipeable-drawer` opens and closes by swiping; it emits `(opened)` and `(closed)`. Swiping needs a touch screen: the demo shows the wiring.

{{ NgDocActions.demo('DrawerSwipeableDemo') }}

## Persistent drawer

`variant="persistent"` keeps the drawer in the layout without a backdrop; you open and close it and move the content yourself.

{{ NgDocActions.demo('DrawerPersistentDemo') }}

## Mini variant drawer

A permanent drawer whose width you switch between a narrow and a wide state through `sx`.

{{ NgDocActions.demo('DrawerMiniVariantDemo') }}

## Clipped under the app bar

A permanent drawer whose paper starts below the app bar: the bar spans the full width and the drawer sits under it.

{{ NgDocActions.demo('DrawerClippedDemo') }}

## Playground

{{ NgDocActions.playground('DrawerPlayground') }}

## Angular specifics

- The drawer renders in a portal on the body (not for `variant="permanent"` and `persistent`), so styles of the surrounding component do not apply to its content.
- `[open]` is an input and `(closed)` an output, as in `mui-dialog`; keep the state in a signal.
- Gestures of `mui-swipeable-drawer` are tested in a real browser only; jsdom has no touch layout.

## Accessibility

A temporary drawer traps focus and returns it to the opener on close. Give the opening button a text or `aria-label`.

## API

`MuiDrawer`, `MuiSwipeableDrawer`. React API: <https://mui.com/material-ui/api/drawer/>.
