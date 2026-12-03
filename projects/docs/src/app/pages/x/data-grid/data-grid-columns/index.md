Everything about the columns array: types, sizes, visibility, groups and calculated columns. The columns are plain `GridColDef` objects; the wrapper does not change them.

MUI documentation: <https://mui.com/x/react-data-grid/column-definition/>.

## Definition and dimensions

Each column needs a `field`. `type` (`string`, `number`, `date`, `boolean`, `singleSelect`) picks the cell, sort and filter behavior. Size a column with `width`, or with `flex` and `minWidth`. Users resize by dragging the separator unless `resizable: false`.

## Visibility, groups and custom columns

`[(columnVisibilityModel)]` hides and shows columns. `columnGroupingModel` puts a header over several columns. `valueGetter` calculates a column from the row, `valueFormatter` changes how the value looks without changing it. The "Decade" column is calculated.

{{ NgDocActions.demo('DataGridColumnsBasicDemo') }}

## Header, menu and autogeneration

A header template is `<ng-template muiGridHeader="field" let-params>`; see [Data Grid](/x/data-grid/data-grid). The column menu has its own slot (`slots.columnMenu`). Without `columns`, the grid does not guess them; build the array from your data.

## Pro and Premium

Column pinning and reordering are Pro features; see [Pro and Premium](/x/data-grid/data-grid-pro-premium).
