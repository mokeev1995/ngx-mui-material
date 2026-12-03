Click a header to sort; click again to reverse, once more to clear. Hold Shift to sort by several columns.

MUI documentation: <https://mui.com/x/react-data-grid/sorting/>.

## Sorting

`[(sortModel)]` holds the sort, `initialState.sorting` sets the first one. A column can set `sortingOrder` (the cycle of clicks), `sortable: false` or its own `sortComparator`. The Role column below compares by text length, and Age cycles through descending first.

{{ NgDocActions.demo('DataGridSortingBasicDemo') }}

## Server-side sorting

`sortingMode="server"` leaves the sorting to you; see [Server-side data](/x/data-grid/data-grid-server-side-data).

## Pro and Premium

Sorting by more than one column at once is a Pro feature: the Community grid sorts by one column.
