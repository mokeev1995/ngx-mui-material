Инструменты для работы с таблицей из кода: API-объект, события, состояние и советы по скорости.

Документация MUI: <https://mui.com/x/react-data-grid/api-object/>, <https://mui.com/x/react-data-grid/events/>, <https://mui.com/x/react-data-grid/state/>, <https://mui.com/x/react-data-grid/performance/>.

## API-объект и события

`injectGridApiRef()` возвращает `{ apiRef, ready }`; передайте `apiRef` таблице и пользуйтесь `apiRef.current`, когда `ready()` стало `true`. События таблицы с простым именем — выходы: `(cellClick)`, `(rowClick)`, `(rowDoubleClick)`, `(cellKeyDown)`, `(cellEditStart)`, `(columnResize)`, `(stateChange)` и другие; на остальные подписывайтесь через `apiRef.current.subscribeEvent(name, handler)`, он возвращает функцию отписки.

{{ NgDocActions.demo('DataGridResourcesBasicDemo') }}

## Состояние

`apiRef.current.state` — всё состояние таблицы; читайте его, не меняйте. Для остального есть `apiRef.current.getSortedRowIds()`, `getRowModels()` и другие геттеры, а то, что можно задать, — управляемые модели.

## Производительность

Передавайте `rows` и `columns` стабильными ссылками; не пересоздавайте `getRowId`, `getRowHeight` и шаблоны ячеек; тяжёлые шаблоны не ставьте в длинные списки; не отключайте виртуализацию.
