When the data lives on a server, the grid sends the paging, sorting and filtering to you instead of doing them itself.

MUI documentation: <https://mui.com/x/react-data-grid/server-side-data/>.

## Server mode

Set `paginationMode="server"`, `sortingMode="server"` and `filterMode="server"` and give the grid the total in `rowCount`. Listen to `(paginationModelChange)`, `(sortModelChange)` and `(filterModelChange)`, request that page and put it in `rows`; show `[loading]` meanwhile. The demo uses a fake endpoint with a delay.

{{ NgDocActions.demo('DataGridServerSideDataBasicDemo') }}

## Angular specifics

- With a `[x]`/`(xChange)` pair instead of `[(x)]` you do the request in the handler. In a real app use `HttpClient` or `httpResource` and cancel the previous request.
- The grid has a built-in data source for lazy loading that is a Pro feature; see [Pro and Premium](/x/data-grid/data-grid-pro-premium).
