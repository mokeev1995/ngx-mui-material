`mui-data-grid` is the MUI X Data Grid (Community): a table with sorting, filtering, pagination, selection and editing built in, and virtualized rows. The wrapper keeps the grid's props as inputs and its controlled state as models, and adds templates for cells, headers, editors and slots. It needs `@mui/x-data-grid` and is imported from `ngx-mui-material/x-data-grid`.

MUI documentation: <https://mui.com/x/react-data-grid/>.

## Basic

`rows` and `columns` are all the grid needs. Give the grid a parent with a height, or set `autoHeight`.

{{ NgDocActions.demo('DataGridBasicDemo') }}

## Controlled state

Every `x` and `onXChange` pair of the grid is a model: `[(sortModel)]`, `[(paginationModel)]`, `[(filterModel)]`, `[(rowSelectionModel)]`, `[(columnVisibilityModel)]`, `[(rowModesModel)]`, `[(cellModesModel)]` and `[(density)]`.

{{ NgDocActions.demo('DataGridModelsDemo') }}

## Cell and header templates

`<ng-template muiGridCell="field" let-params>` renders the cells of a column, `muiGridHeader` its header. The template gets the cell or header params as the implicit variable. Put the templates in the content of `mui-data-grid`; your `columns` array is not changed.

{{ NgDocActions.demo('DataGridTemplatesDemo') }}

## Editing

Mark a column `editable` and double-click a cell. `muiGridEditCell` replaces the editor with a template; hand the new value to the grid with `params.api.setEditCellValue(…)`. `processRowUpdate` receives the edited row and returns the row to keep.

{{ NgDocActions.demo('DataGridEditingDemo') }}

## Overlays and slots

`<ng-template muiGridSlot="noRowsOverlay">` (also `loadingOverlay`, `noResultsOverlay`, `footer` and `toolbar`) replaces that part of the grid. A `toolbar` template shows the toolbar without `showToolbar`; see [Data Grid Toolbar](/x/data-grid/data-grid-toolbar) for its components.

{{ NgDocActions.demo('DataGridOverlaysDemo') }}

## API object

`injectGridApiRef()` returns `{ apiRef, ready }`. Pass `apiRef` to the grid and call `apiRef.current` once `ready()` is `true`.

{{ NgDocActions.demo('DataGridApiRefDemo') }}

## Playground

{{ NgDocActions.playground('DataGridPlayground') }}

## Angular specifics

- The grid renders in the browser only; on the server the wrapper renders nothing (see the SSR guide).
- jsdom has no layout, so it does not virtualize rows. Tests of virtualization, column resizing and keyboard navigation belong in a real browser.
- Pass `columns` and `rows` as stable references (a field or a signal), not a new array on every change detection.
- Pro and Premium features (pinning, tree data, row grouping, …) are not part of the Community grid and are planned for later.

## Accessibility

The grid follows the ARIA grid pattern: arrow keys move between cells, `Enter` starts editing, `Space` selects a row. Label it with `aria-label` or `aria-labelledby` on `mui-data-grid`; the `id` goes to the grid root.

## API

`MuiDataGrid`, `MuiGridCell`, `MuiGridEditCell`, `MuiGridHeader`, `MuiGridSlot` and `injectGridApiRef` from `ngx-mui-material/x-data-grid`. The props are those of the [React component](https://mui.com/x/api/data-grid/data-grid/).
