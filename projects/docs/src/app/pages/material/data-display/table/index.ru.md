Таблица показывает строки данных по столбцам. `mui-table` рисует `Table` из MUI; она собирается из `mui-table-head`, `mui-table-body` и `mui-table-footer`, в которых лежат `mui-table-row` с `mui-table-cell`. `mui-table-container` добавляет прокрутку, `mui-table-sort-label` отмечает сортируемый столбец, `mui-table-pagination` листает строки.

Документация MUI: <https://mui.com/material-ui/react-table/>.

## Простая таблица

Строки приходят из `@for`. Ячейка-заголовок в теле (`component="th"` и `scope="row"`) называет свою строку.

{{ NgDocActions.demo('TableBasicDemo') }}

## Плотная таблица

`size="small"` уменьшает отступы в ячейках.

{{ NgDocActions.demo('TableDenseDemo') }}

## Сортировка

`mui-table-sort-label` показывает направление; демо сортирует свои данные по `(click)`. `sortDirection` на ячейке задаёт `aria-sort`.

{{ NgDocActions.demo('TableSortingDemo') }}

## Постраничный вывод

`mui-table-pagination` кладётся в строку подвала. `page` и `rowsPerPage` — модели.

{{ NgDocActions.demo('TablePaginationDemo') }}

## Закреплённый заголовок

`stickyHeader` оставляет заголовок на месте при прокрутке контейнера; задайте `mui-table-container` значение `maxHeight`.

{{ NgDocActions.demo('TableStickyDemo') }}

## Объединение ячеек

`colSpan` и `rowSpan` у ячейки.

{{ NgDocActions.demo('TableSpanningDemo') }}

## Группировка столбцов

Строка заголовка с `colSpan` объединяет столбцы под одним названием.

{{ NgDocActions.demo('TableColumnGroupingDemo') }}

## Выбор строк

`mui-checkbox` в первой ячейке строки выбирает её; флажок в заголовке «неопределённый», пока выбраны не все строки.

{{ NgDocActions.demo('TableSelectingDemo') }}

## Оформление

Цвета, зебра и рамки задаются через `sx` у таблицы и классы MUI.

{{ NgDocActions.demo('TableCustomizationDemo') }}

## Песочница

{{ NgDocActions.playground('TablePlayground') }}

## Особенности Angular

Части таблицы рисуют друг друга (собираемые дети, ADR 0004): `mui-table` рисует шапку, тело и подвал, те — свои строки, а строки — ячейки и `mui-table-pagination`. В DOM настоящие `table > thead|tbody|tfoot > tr > th|td` без элементов-обёрток между частями, где бы они ни стояли в шаблоне (`@for`, `@if` или ваш компонент). Соблюдайте эту вложенность: всё остальное, что лежит прямо в одной из частей, не рисуется.

- `(click)` на строках и ячейках работает.
- `colSpan` и `rowSpan` — входы `mui-table-cell`.
- `mui-table-pagination` вне таблицы (`component="div"`) — обычный компонент.
- Виртуальный список строк и раскрывающиеся строки пока не охвачены.

## Доступность

Используйте ячейки-заголовки (`mui-table-head` делает свои ячейки `th`) и `scope="row"` для заголовков строк; подпишите таблицу через `aria-label` или подпись. Задайте `sortDirection` ячейке отсортированного столбца.

## API

`MuiTable`, `MuiTableContainer`, `MuiTableHead`, `MuiTableBody`, `MuiTableFooter`, `MuiTableRow`, `MuiTableCell`, `MuiTablePagination`, `MuiTableSortLabel`. React API: <https://mui.com/material-ui/api/table/>, <https://mui.com/material-ui/api/table-cell/>, <https://mui.com/material-ui/api/table-pagination/>.
