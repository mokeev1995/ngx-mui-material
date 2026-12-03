Cells and rows are editable when the column has `editable: true`. A cell edits on double-click or `Enter`; with `editMode="row"` the whole row edits at once.

MUI documentation: <https://mui.com/x/react-data-grid/editing/>.

## Overview and persistence

`[(rowModesModel)]` and `[(cellModesModel)]` hold which rows or cells are being edited, so you can start and stop editing from your own buttons. `processRowUpdate` receives the edited row and returns the row to keep; return a rejected promise, or throw, to refuse it, and handle it in `onProcessRowUpdateError`. Save to the server there.

{{ NgDocActions.demo('DataGridEditingBasicDemo') }}

## Custom edit component

`muiGridEditCell` replaces the editor with a template, see the [Data Grid](/x/data-grid/data-grid) page: use `params.api.setEditCellValue({ id, field, value })` to hand the value over, and `stopCellEditMode` to finish. The `mui-text-field`, `mui-select` and other wrappers work inside it.

## Recipes

Events `(rowEditStart)`, `(rowEditStop)`, `(cellEditStart)` and `(cellEditStop)` let you cancel editing on a blur or validate before it ends.
