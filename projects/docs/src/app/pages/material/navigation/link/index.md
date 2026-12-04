A link goes to another page or place. `mui-link` is MUI's `Link`: an anchor styled with the theme's typography.

MUI documentation: <https://mui.com/material-ui/react-link/>.

## Basic

`href` is the address; `target` and `rel` are passed to the anchor.

{{ NgDocActions.demo('LinkBasicDemo') }}

## Underline

`underline` is `always` (the default), `hover` or `none`.

{{ NgDocActions.demo('LinkUnderlineDemo') }}

## Color

`color` takes a theme color or a path such as `text.secondary`.

{{ NgDocActions.demo('LinkColorDemo') }}

## Link as a button

`component="button"` renders a `button` that looks like a link, for actions that do not navigate.

{{ NgDocActions.demo('LinkButtonDemo') }}

## Accessibility demo

A link inside text must differ by more than color: keep the underline, and give a link that opens elsewhere a text hint.

{{ NgDocActions.demo('LinkAccessibilityDemo') }}

## Playground

{{ NgDocActions.playground('LinkPlayground') }}

## Angular specifics

- `mui-link` is a plain wrapper; inside `mui-breadcrumbs` it becomes one of the breadcrumbs' items.
- `href`, `target` and `rel` are inputs; other anchor attributes go through the DOM attribute inputs (`id`, `aria-*`).

## Accessibility

Use real links (`href`) for navigation and buttons for actions. A link text must say where the link leads; do not rely on color alone: keep the underline for links inside text.

## API

`MuiLink`. React API: <https://mui.com/material-ui/api/link/>.
