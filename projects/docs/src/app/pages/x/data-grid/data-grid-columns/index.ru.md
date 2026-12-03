Всё о массиве `columns`: типы, размеры, видимость, группы и вычисляемые столбцы. Столбцы — обычные объекты `GridColDef`; обёртка их не меняет.

Документация MUI: <https://mui.com/x/react-data-grid/column-definition/>.

## Определение и размеры

Каждому столбцу нужен `field`. `type` (`string`, `number`, `date`, `boolean`, `singleSelect`) выбирает поведение ячейки, сортировки и фильтра. Размер задают `width` или `flex` с `minWidth`. Пользователь меняет ширину перетаскиванием разделителя, если не указано `resizable: false`.

## Видимость, группы и свои столбцы

`[(columnVisibilityModel)]` скрывает и показывает столбцы. `columnGroupingModel` ставит общий заголовок над несколькими столбцами. `valueGetter` вычисляет столбец по строке, `valueFormatter` меняет вид значения, не меняя его. Столбец «Десятилетие» вычисляемый.

{{ NgDocActions.demo('DataGridColumnsBasicDemo') }}

## Заголовок, меню и автогенерация

Шаблон заголовка — `<ng-template muiGridHeader="field" let-params>`, см. [Data Grid](/x/data-grid/data-grid). У меню столбца свой слот (`slots.columnMenu`). Без `columns` таблица столбцы не угадывает: соберите массив из своих данных.

## Pro и Premium

Закрепление и перестановка столбцов — возможности Pro, см. [Pro и Premium](/x/data-grid/data-grid-pro-premium).
