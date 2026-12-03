A cell shows the value of its column for a row. Format it, style it or replace it with a template.

MUI documentation: <https://mui.com/x/react-data-grid/cells/>.

## Value, format and class

`valueFormatter` changes how a value is shown, `cellClassName` adds a class to cells (style it with `sx` or your own CSS). `<ng-template muiGridCell="field" let-params>` replaces the content; the template gets the cell params (`value`, `row`, `id`, `api`).

{{ NgDocActions.demo('DataGridCellsBasicDemo') }}

## Angular specifics

A cell template is an ordinary Angular template: it can use components, pipes and your signals. It is rendered inside the grid, so keep it light for long lists.
