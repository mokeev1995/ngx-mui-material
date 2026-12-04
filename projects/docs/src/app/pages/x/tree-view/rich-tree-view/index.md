`mui-rich-tree-view` renders the tree from data: `items` is an array of objects with an `id`, a `label` and optional `children`. Import it from `ngx-mui-material/x-tree-view`. For a tree written in the template see [mui-simple-tree-view](/x/tree-view/simple-tree-view).

MUI documentation: <https://mui.com/x/react-tree-view/rich-tree-view/items/>.

## Items

If your objects use other field names, `getItemId`, `getItemLabel` and `getItemChildren` read them. `isItemDisabled` disables items by a rule, and `loading` shows a loading state in place of the items.

{{ NgDocActions.demo('RichTreeViewItemsDemo') }}

## Selection

`multiSelect` and `checkboxSelection` work as in the simple tree. `selectionPropagation` links the checkboxes: with `parents` and `descendants` on, selecting a parent selects all its children, and a parent becomes selected when all its children are.

{{ NgDocActions.demo('RichTreeViewSelectionDemo') }}

## Expansion

`[(expandedItems)]` holds the open ids and `(itemExpansionToggle)` reports each change. The children of a closed item are not rendered.

{{ NgDocActions.demo('RichTreeViewExpansionDemo') }}

## Customization

`itemChildrenIndentation`, `itemHeight`, `sx` and `slots` / `slotProps` change the look. `itemHeight` also sets the row height that virtualization will use.

{{ NgDocActions.demo('RichTreeViewCustomizationDemo') }}

## Item customization

`slots.item` swaps the component that draws an item, `slotProps.item` passes props to it, and `slots.expandIcon` and `slots.collapseIcon` change the arrows. For colors and spacing use `sx` on the tree with the `MuiTreeItem-*` classes.

## Focus

Keyboard navigation is the same as in the simple tree. `isItemDisabled` marks items disabled; `disabledItemsFocusable` lets the focus land on them.

{{ NgDocActions.demo('RichTreeViewFocusDemo') }}

## Label editing

`isItemEditable` (a boolean or a function of the item) lets the user rename items: `Enter` or a double click starts editing, `Enter` saves and `Escape` cancels. `(itemLabelChange)` emits `{ itemId, label }`; the tree does not change your `items`, so write the new label into your data.

{{ NgDocActions.demo('RichTreeViewLabelEditingDemo') }}

## API object

`injectTreeViewApiRef()` returns `{ apiRef, ready }`. Pass `apiRef` to the tree; once `ready()` is `true`, `apiRef.current` offers methods such as `setItemExpansion`, `focusItem` and `getItem`. Its methods are optional in the types, so call them with `?.()`.

{{ NgDocActions.demo('RichTreeViewApiRefDemo') }}

## Angular specifics

The tree reports changes through outputs and does not become controlled until you bind an input. The same API object works with `mui-simple-tree-view`. Virtualization, lazy loading and reordering are Pro features (see [Tree View: Pro features](/x/tree-view/tree-view-pro)).
