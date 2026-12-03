Change how the grid looks without replacing it.

MUI documentation: <https://mui.com/x/react-data-grid/style/>, <https://mui.com/x/react-data-grid/overlays/>, <https://mui.com/x/react-data-grid/components/>.

## Styling basics and recipes

`sx` styles the grid and its parts through the `MuiDataGrid-*` classes; `getRowClassName` and `cellClassName` add your classes to rows and cells; `density` changes the spacing. The demo gives the header a background and stripes the rows.

{{ NgDocActions.demo('DataGridCustomizationBasicDemo') }}

## Overlays

The loading, empty and no-results states are slots: `muiGridSlot="loadingOverlay"`, `"noRowsOverlay"` and `"noResultsOverlay"`; see the demo on [Data Grid](/x/data-grid/data-grid).

## Custom subcomponents

Every part of the grid (footer, pagination, panels, icons) is a slot of the React grid. `muiGridSlot` covers the common ones as templates; other slots take a React component through `slots` and `slotProps`, for example with `reactSlot`.

## Angular specifics

Pass `sx` as a stable object. The classes of the React grid (`MuiDataGrid-…`) are public; see the page of the MUI API for the list.
