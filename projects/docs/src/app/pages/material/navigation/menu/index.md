A menu is a short list of actions that opens over the page next to the thing that triggered it. `mui-menu` is MUI's `Menu` (a `Popover` with a `MenuList` inside); `mui-menu-list` is the bare list, for a menu you place yourself.

MUI documentation: <https://mui.com/material-ui/react-menu/>.

## Basic menu

The menu is open while `[open]` is true and sits next to `[anchorEl]`. It tells you to close with `(closed)`; the event value is the reason (`backdropClick`, `escapeKeyDown`, `tabKeyDown`).

{{ NgDocActions.demo('MenuBasicDemo') }}

## Menu list

`mui-menu-list` is only the list: use it inside a `mui-paper` for a menu that is always visible. Items can hold `mui-list-item-icon` and `mui-list-item-text`.

{{ NgDocActions.demo('MenuListDemo') }}

## Selected item

With `variant="selectedMenu"` the menu focuses the item that has `[selected]` when it opens.

{{ NgDocActions.demo('MenuSelectedDemo') }}

## Max height

Limit the height through the paper slot; the list scrolls inside it.

{{ NgDocActions.demo('MenuMaxHeightDemo') }}

## Positioned menu

`anchorOrigin` is the point of the button the menu starts from, `transformOrigin` the point of the menu placed there.

{{ NgDocActions.demo('MenuPositionedDemo') }}

## Dense menu

`dense` on the items makes them lower.

{{ NgDocActions.demo('MenuDenseDemo') }}

## Change transition

`transitionDuration` sets how long the menu takes to open and close, in milliseconds.

{{ NgDocActions.demo('MenuTransitionDemo') }}

## Context menu

With `anchorReference="anchorPosition"` the menu opens at coordinates, here at the pointer.

{{ NgDocActions.demo('MenuContextMenuDemo') }}

## Account menu

An avatar button opens a menu with a divider between the groups of items.

{{ NgDocActions.demo('MenuAccountDemo') }}

## Customization

The paper and the items are styled through `slotProps.paper` and `sx`.

{{ NgDocActions.demo('MenuCustomizationDemo') }}

## Playground

{{ NgDocActions.playground('MenuPlayground') }}

## Angular specifics

- `mui-menu-item`, `mui-divider` and `mui-list-subheader` placed in the menu are collected by it (ADR 0004): `@for` and `@if` work, and `(click)` on an item fires. Anything else placed directly in the menu is not rendered. The same `mui-menu-item` is the option of `mui-select`.
- `anchorEl` takes an element (or a function returning one). A click on `mui-button` comes from the real button inside it, so take `event.target.closest('button')`, as the demos do: the host of a wrapper has no box of its own.
- The menu is rendered in a portal on `document.body`, like in MUI; `disablePortal` keeps it in place.

## Accessibility

MUI gives the list `role="menu"` and the items `role="menuitem"`, with arrow-key navigation and focus return to the trigger. Give the trigger `aria-haspopup="true"`.

## API

`MuiMenu`, `MuiMenuList` (items: `MuiMenuItem`). React API: <https://mui.com/material-ui/api/menu/>.
