The tools for working with a grid from code: the API object, the events, the state and tips for speed.

MUI documentation: <https://mui.com/x/react-data-grid/api-object/>, <https://mui.com/x/react-data-grid/events/>, <https://mui.com/x/react-data-grid/state/>, <https://mui.com/x/react-data-grid/performance/>.

## API object and events

`injectGridApiRef()` returns `{ apiRef, ready }`; pass `apiRef` to the grid and use `apiRef.current` after `ready()` is true. Grid events with a plain name are outputs: `(cellClick)`, `(rowClick)`, `(rowDoubleClick)`, `(cellKeyDown)`, `(cellEditStart)`, `(columnResize)`, `(stateChange)` and so on; others you subscribe to with `apiRef.current.subscribeEvent(name, handler)`, which returns the unsubscribe function.

{{ NgDocActions.demo('DataGridResourcesBasicDemo') }}

## State

`apiRef.current.state` is the whole state of the grid; read it, do not mutate it. Use `apiRef.current.getSortedRowIds()`, `getRowModels()` and the other getters, and the controlled models for what you can set.

## Performance

Pass `rows` and `columns` as stable references; memoize `getRowId`, `getRowHeight` and cell templates; keep heavy templates out of long lists; leave virtualization on.
