Щёлкните заголовок, чтобы отсортировать; ещё раз — в обратном порядке; ещё раз — сбросить. Сортировка по нескольким столбцам — через Shift.

Документация MUI: <https://mui.com/x/react-data-grid/sorting/>.

## Сортировка

`[(sortModel)]` хранит сортировку, `initialState.sorting` задаёт начальную. У столбца можно указать `sortingOrder` (цикл щелчков), `sortable: false` или свой `sortComparator`. Столбец «Роль» сравнивает по длине текста, а «Возраст» сначала сортируется по убыванию.

{{ NgDocActions.demo('DataGridSortingBasicDemo') }}

## Сортировка на сервере

`sortingMode="server"` оставляет сортировку вам; см. [Данные с сервера](/x/data-grid/data-grid-server-side-data).

## Pro и Premium

Сортировка сразу по нескольким столбцам — возможность Pro: Community-таблица сортирует по одному столбцу.
