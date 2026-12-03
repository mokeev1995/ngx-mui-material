How a Data Grid takes its space, how its rows are laid out and why a grid with thousands of rows stays fast. The grid is an ordinary block: it fills the width of its parent and needs a height.

MUI documentation: <https://mui.com/x/react-data-grid/layout/>, <https://mui.com/x/react-data-grid/virtualization/>, <https://mui.com/x/react-data-grid/scrolling/>.

## Layout

Give the parent a height, or set `autoHeight` so the grid grows with its rows. `density` is a model (`[(density)]`): `compact`, `standard` or `comfortable`. The grid below holds 500 rows; the density buttons change the row height.

{{ NgDocActions.demo('DataGridLayoutBasicDemo') }}

## Virtualization

Only the rows (and columns) in the viewport, plus a buffer, are in the DOM. `rowBufferPx` and `columnBufferPx` set the buffer. Disable it with `disableVirtualization` for printing or tests; a grid with many rows then gets slow.

jsdom has no layout, so it does not virtualize. Test virtualization in a real browser (`*.browser.spec.ts`).

## Scrolling

The grid scrolls inside its own container. Scroll to a cell or a row with the API object: `apiRef.current.scrollToIndexes({ rowIndex, colIndex })`, see [Resources](/x/data-grid/data-grid-resources).

## Angular specifics

- The grid renders in the browser only (see the SSR guide).
- Wrap `mui-data-grid` in an element with a height; the wrapper itself has `display: contents`.
