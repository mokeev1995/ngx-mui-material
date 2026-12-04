A table shows rows of data in columns. `mui-table` renders MUI's `Table`; it is built from `mui-table-head`, `mui-table-body` and `mui-table-footer`, which hold `mui-table-row`s of `mui-table-cell`s. `mui-table-container` makes it scroll, `mui-table-sort-label` marks a sortable column and `mui-table-pagination` pages the rows.

MUI documentation: <https://mui.com/material-ui/react-table/>.

## Basic table

Rows come from `@for`. A header cell inside the body (`component="th"` with `scope="row"`) names its row.

{{ NgDocActions.demo('TableBasicDemo') }}

## Dense table

`size="small"` tightens the cells.

{{ NgDocActions.demo('TableDenseDemo') }}

## Sorting

`mui-table-sort-label` shows the direction; the demo sorts its own data on `(click)`. `sortDirection` on the cell sets `aria-sort`.

{{ NgDocActions.demo('TableSortingDemo') }}

## Pagination

`mui-table-pagination` goes in a row of the footer. `page` and `rowsPerPage` are models.

{{ NgDocActions.demo('TablePaginationDemo') }}

## Sticky header

`stickyHeader` keeps the header when the container scrolls; give `mui-table-container` a `maxHeight`.

{{ NgDocActions.demo('TableStickyDemo') }}

## Spanning

`colSpan` and `rowSpan` on a cell.

{{ NgDocActions.demo('TableSpanningDemo') }}

## Column grouping

A header row with `colSpan` groups the columns under one title.

{{ NgDocActions.demo('TableColumnGroupingDemo') }}

## Selecting rows

A `mui-checkbox` in the first cell of each row selects it; the header checkbox is indeterminate while only some rows are selected.

{{ NgDocActions.demo('TableSelectingDemo') }}

## Customization

Colors, stripes and borders go through `sx` on the table and the MUI class names.

{{ NgDocActions.demo('TableCustomizationDemo') }}

## Playground

{{ NgDocActions.playground('TablePlayground') }}

## Angular specifics

The table parts render each other (collected children, ADR 0004): `mui-table` renders its head, body and footer, they render their rows, and rows render their cells and `mui-table-pagination`. The DOM is a real `table > thead|tbody|tfoot > tr > th|td`, with no wrapper element between the parts, wherever they sit in the template (`@for`, `@if` or your own component). Keep the parts in that order of nesting; anything else placed directly in one of them is not rendered.

- `(click)` works on rows and cells.
- `colSpan` and `rowSpan` are inputs of `mui-table-cell`.
- `mui-table-pagination` outside a table (`component="div"`) is a plain component.
- Virtualized and collapsible rows are not covered yet.

## Accessibility

Use header cells (`mui-table-head` makes its cells `th`) and `scope="row"` for row headers; label the table with `aria-label` or a caption. Set `sortDirection` on the sorted header cell.

## API

`MuiTable`, `MuiTableContainer`, `MuiTableHead`, `MuiTableBody`, `MuiTableFooter`, `MuiTableRow`, `MuiTableCell`, `MuiTablePagination`, `MuiTableSortLabel`. React API: <https://mui.com/material-ui/api/table/>, <https://mui.com/material-ui/api/table-cell/>, <https://mui.com/material-ui/api/table-pagination/>.
