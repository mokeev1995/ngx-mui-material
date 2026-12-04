`mui-modal` is the base of dialogs, menus and drawers: a portal, a backdrop, a focus trap and scroll lock. Put the content in an element of your own.

MUI documentation: <https://mui.com/material-ui/react-modal/>.

## Basic

{{ NgDocActions.demo('ModalBasicDemo') }}

## Nested modal

{{ NgDocActions.demo('ModalNestedDemo') }}

## Keep mounted

`keepMounted` keeps the content in the DOM while the modal is closed.

{{ NgDocActions.demo('ModalKeepMountedDemo') }}

## Angular specifics

- Set `[open]` and handle `(closed)`; it carries the reason (`backdropClick` or `escapeKeyDown`).
- The projected content wrapper is a block element here, so the modal can focus it.
- For ready-made surfaces use `mui-dialog`, `mui-menu` or `mui-drawer`.

## Accessibility

Label it with `aria-labelledby` and `aria-describedby`. Focus moves into the modal and returns when it closes.

## API

`MuiModal`. React API: <https://mui.com/material-ui/api/modal/>.
