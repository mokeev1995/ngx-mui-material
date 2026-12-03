Users select rows by a click or by the checkbox column.

MUI documentation: <https://mui.com/x/react-data-grid/row-selection/>.

## Row selection

`[(rowSelectionModel)]` is an object `{ type: 'include' | 'exclude', ids: Set }`; the `exclude` type means "all rows except these". `checkboxSelection` adds the checkbox column, `disableRowSelectionOnClick` keeps clicks from selecting, `isRowSelectable` blocks single rows. `keepNonExistentRowsSelected` keeps ids of rows that left the page.

{{ NgDocActions.demo('DataGridSelectionBasicDemo') }}

## Pro and Premium

Cell range selection is a Premium feature.
