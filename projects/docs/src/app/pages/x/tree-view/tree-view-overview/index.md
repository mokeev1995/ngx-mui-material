A tree view shows nested data that the user opens and closes: files, categories, an organization. MUI X ships two components in the Community package `@mui/x-tree-view`, and ngx-mui-material wraps both in the entry point `ngx-mui-material/x-tree-view`.

MUI documentation: <https://mui.com/x/react-tree-view/>.

## Quickstart

Install `@mui/x-tree-view` next to the other MUI packages (`ng add ngx-mui-material --packages=x-tree-view` does it) and import the components you need.

{{ NgDocActions.demo('TreeViewOverviewBasicDemo') }}

## Two components

`mui-simple-tree-view` with `mui-tree-item` describes the tree in the template: every item is an element, and children are written inside their parent. Pick it for a small tree that does not change much.

`mui-rich-tree-view` takes the tree as data in `items` (objects with `id`, `label` and `children`) and renders it itself. Pick it for data that comes from a server, for large trees, for label editing and for the API object (`injectTreeViewApiRef()`).

Both emit the same events, take the same state inputs (`expandedItems`, `selectedItems`) and are styled the same way.

## State

`expandedItems` and `selectedItems` work as inputs with an `Change` output, so `[(expandedItems)]="open"` keeps your signal in sync. Leave an input unbound and the tree keeps the state itself: a bound input makes the tree controlled, as in MUI.

## Pro features

Virtualization, lazy loading of children and reordering belong to `@mui/x-tree-view-pro`, which ngx-mui-material does not wrap yet. See [Tree View: Pro features](/x/tree-view/tree-view-pro).
