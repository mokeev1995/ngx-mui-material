`mui-simple-tree-view` builds a tree from `mui-tree-item` elements: an item written inside another item becomes its child. Every item needs an `itemId` that is unique in the tree and a `label`. Import both from `ngx-mui-material/x-tree-view`.

MUI documentation: <https://mui.com/x/react-tree-view/simple-tree-view/items/>.

## Items

Nest `mui-tree-item` elements as deep as you need. Items can come and go with `@if` and `@for`; each one finds its place in the tree by where it is written. Put only items directly in the tree view: other elements there are not rendered.

{{ NgDocActions.demo('SimpleTreeViewBasicDemo') }}

## Selection

`multiSelect` allows several items, `checkboxSelection` adds a checkbox to each one, and `[(selectedItems)]` holds the ids (a single id, or an array with `multiSelect`). `disableSelection` turns selection off for the whole tree.

{{ NgDocActions.demo('SimpleTreeViewSelectionDemo') }}

## Expansion

`[(expandedItems)]` holds the ids of the open items. By default a click on the item opens it; `expansionTrigger="iconContainer"` opens it only by the arrow. `(itemExpansionToggle)` emits the id of the item that was opened or closed.

{{ NgDocActions.demo('SimpleTreeViewExpansionDemo') }}

## Customization

`itemChildrenIndentation` sets the indent of nested items, `sx` and the `MuiTreeItem-*` classes style the rest, and `slots` replace the icons and the other parts of an item.

{{ NgDocActions.demo('SimpleTreeViewCustomizationDemo') }}

## Focus

The arrow keys, `Home`, `End` and type-ahead move the focus between items. A disabled item is skipped unless `disabledItemsFocusable` is on. `(itemFocus)` emits the id of the focused item.

{{ NgDocActions.demo('SimpleTreeViewFocusDemo') }}

## Accessibility

The tree follows the WAI-ARIA tree pattern: it has `role="tree"`, items have `role="treeitem"` with `aria-expanded` and `aria-selected`. Arrow keys move the focus, `Enter` and `Space` select, `Home` and `End` jump to the first and last item. Give the tree an accessible name with `aria-label` or `aria-labelledby`.

## Angular specifics

A tree item has no host element in the DOM, so only `(click)` works on it; use `(itemClick)` of the tree view for the item that was clicked. A `mui-tree-item` outside `mui-simple-tree-view` throws an error that says so. For a tree that comes from data use [mui-rich-tree-view](/x/tree-view/rich-tree-view).
