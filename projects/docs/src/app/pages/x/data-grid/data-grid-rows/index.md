Rows are plain objects with a unique `id` (or the field that `getRowId` returns). Pass a new array to update them.

MUI documentation: <https://mui.com/x/react-data-grid/row-definition/>.

## Definition, updates and height

Keep `rows` in a signal and set a new array on every change; the grid compares references. `getRowId` takes the id from another field. `rowHeight` sets one height, `getRowHeight` one per row (return `null` or `auto` for a content-sized row). The demo adds a row, changes all rows and gives rows of people over 80 a taller row.

{{ NgDocActions.demo('DataGridRowsBasicDemo') }}

## Spanning

A cell can span several columns: return a number from `colSpan` on the column. Row spanning is set with `rowSpanValueGetter`.

## Pro and Premium

Master detail, row ordering, row pinning and lazy loading are Pro features; see [Pro and Premium](/x/data-grid/data-grid-pro-premium).
