A list is a column of related rows: text, icons, avatars and actions. `mui-list` renders MUI's `List`; its rows are `mui-list-item`, `mui-list-item-button` and `mui-list-subheader`, with `mui-list-item-icon`, `mui-list-item-avatar` and `mui-list-item-text` inside them.

MUI documentation: <https://mui.com/material-ui/react-list/>.

## Basic list

A `nav` list of buttons. `mui-list-item-button` is the clickable row; wrap it in `mui-list-item` with `disablePadding` for a real `ul > li`.

{{ NgDocActions.demo('ListBasicDemo') }}

## Nested list

A list inside a list item. Put it in the same `mui-list-item` as the button that opens it; the `@if` shows and hides it.

{{ NgDocActions.demo('ListNestedDemo') }}

## Folder list

An avatar, a primary line and a secondary line.

{{ NgDocActions.demo('ListFolderDemo') }}

## Selected item

`selected` marks the current row.

{{ NgDocActions.demo('ListSelectedDemo') }}

## Checkbox list

A checkbox at the end of each row. It goes in `<ng-template #secondaryAction>` inside `mui-list-item`.

{{ NgDocActions.demo('ListControlsDemo') }}

## Sticky subheader

Subheader rows stay at the top of a scrolling list; `disableSticky` turns that off.

{{ NgDocActions.demo('ListStickyDemo') }}

## Dividers

`divider` on `mui-list-item` draws a line under the row. For a line of its own, put `mui-divider` inside a `mui-list-item` (`variant="inset"` aligns it with the text): a bare `li` separator directly in the list is flagged by accessibility checkers.

{{ NgDocActions.demo('ListDividersDemo') }}

## Router integration

A list item button becomes a link; `muiRouterLinkActive="selected"` highlights the one that matches the URL. See [Router links](/integration/router-links).

{{ NgDocActions.demo('ListRouterDemo') }}

## Switch list

A `mui-switch` in the `secondaryAction` template of an item turns a list into a settings panel.

{{ NgDocActions.demo('ListSwitchDemo') }}

## Align items

`alignItems="flex-start"` aligns the avatar to the top of a multi-line item.

{{ NgDocActions.demo('ListAlignItemsDemo') }}

## Gutters

`disableGutters` removes the horizontal padding of an item; the first list keeps it.

{{ NgDocActions.demo('ListGuttersDemo') }}

## Customization

Style the parts through `sx` and the class names of MUI (`.MuiListItemButton-root`, `.Mui-selected`).

{{ NgDocActions.demo('ListCustomizationDemo') }}

## Interactive

Switches change the list: a dense layout and secondary text; removing an item updates the signal.

{{ NgDocActions.demo('ListInteractiveDemo') }}

## Playground

{{ NgDocActions.playground('ListPlayground') }}

## Angular specifics

`mui-list` renders its rows itself (a collected child, ADR 0004): the DOM is a plain `ul > li`, not a wrapper element per row. The rows are `mui-list-item`, `mui-list-item-button`, `mui-list-subheader` and `mui-divider`, wherever they sit in the template (inside `@for`, `@if` or your own component). Anything else placed directly in `mui-list` is not rendered: put it inside a `mui-list-item`.

- `(click)` works on a row, as on any element.
- A row's end action (`secondaryAction`) is `<ng-template #secondaryAction>` inside `mui-list-item`, not `reactSlot`.
- Inside a `mui-list-item`, other wrappers (`mui-list-item-button`, `mui-list-item-text`, a nested `mui-list`) behave as usual.

## Accessibility

Give a navigation list `component="nav"` and an `aria-label`. A `ul` of rows is announced as a list with its length; do not wrap rows in extra elements.

## API

`MuiList`, `MuiListItem`, `MuiListItemButton`, `MuiListItemIcon`, `MuiListItemAvatar`, `MuiListItemText`, `MuiListSubheader`. React API: <https://mui.com/material-ui/api/list/>, <https://mui.com/material-ui/api/list-item/>, <https://mui.com/material-ui/api/list-item-button/>.
