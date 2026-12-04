A floating action button (FAB) is the main action of a screen, shown as a round button above the content: "compose", "add", "navigate".

MUI documentation: <https://mui.com/material-ui/react-floating-action-button/>.

## Basic FAB

A circular FAB holds an icon and needs an `aria-label`; `variant="extended"` adds a text label.

{{ NgDocActions.demo('FloatingActionButtonBasicDemo') }}

## Size

`small`, `medium` and `large` (the default), for both variants.

{{ NgDocActions.demo('FloatingActionButtonSizeDemo') }}

## Animation

Showing and hiding a FAB with the `Zoom` transition comes with the transitions (stage 17).

## Animation

Wrap a `mui-fab` in `mui-zoom` to animate it in and out; here a toggle swaps two buttons.

{{ NgDocActions.demo('FloatingActionButtonAnimationDemo') }}

## Playground

{{ NgDocActions.playground('FabPlayground') }}

## Angular specifics

Bind `(click)` on `mui-fab`. With `href` the FAB renders a link.

## Accessibility

Use one FAB per screen, for its most common action. A FAB with only an icon needs `aria-label`.

## API

`MuiFab`. React API: <https://mui.com/material-ui/api/fab/>.
