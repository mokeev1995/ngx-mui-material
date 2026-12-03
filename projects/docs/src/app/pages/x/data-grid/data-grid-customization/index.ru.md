Измените внешний вид таблицы, не заменяя её.

Документация MUI: <https://mui.com/x/react-data-grid/style/>, <https://mui.com/x/react-data-grid/overlays/>, <https://mui.com/x/react-data-grid/components/>.

## Стили

`sx` оформляет таблицу и её части через классы `MuiDataGrid-*`; `getRowClassName` и `cellClassName` добавляют ваши классы строкам и ячейкам; `density` меняет отступы. Демо красит заголовок и делает полосатые строки.

{{ NgDocActions.demo('DataGridCustomizationBasicDemo') }}

## Оверлеи

Состояния загрузки, пустой таблицы и пустого результата — слоты: `muiGridSlot="loadingOverlay"`, `"noRowsOverlay"` и `"noResultsOverlay"`; см. демо на странице [Data Grid](/x/data-grid/data-grid).

## Свои подкомпоненты

Каждая часть таблицы (подвал, пагинация, панели, иконки) — слот React-таблицы. `muiGridSlot` закрывает частые случаи шаблонами; остальные слоты принимают React-компонент через `slots` и `slotProps`.

## Особенности Angular

Передавайте `sx` стабильным объектом. Классы React-таблицы (`MuiDataGrid-…`) публичные; список — в справочнике API MUI.
