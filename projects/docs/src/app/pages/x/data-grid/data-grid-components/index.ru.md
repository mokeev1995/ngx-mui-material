Части таблицы — панель инструментов, панели, экспорт и быстрый фильтр — это компоненты, которые вы собираете сами.

Документация MUI: <https://mui.com/x/react-data-grid/components/>.

## Использование

Панель инструментов — это `<ng-template muiGridSlot="toolbar">` с `mui-grid-toolbar` внутри; кнопки и быстрый фильтр — компоненты `mui-grid-*`, которые работают только внутри таблицы. Панели столбцов и фильтров открываются из `mui-grid-columns-panel-trigger` и `mui-grid-filter-panel-trigger`.

{{ NgDocActions.demo('DataGridComponentsBasicDemo') }}

## Панель, экспорт и быстрый фильтр

У каждой части свои компоненты, они перечислены на странице [Data Grid Toolbar](/x/data-grid/data-grid-toolbar); экспорт показан на странице [Экспорт](/x/data-grid/data-grid-export).

## Поле запроса, строка формул и остальные панели

Поле запроса и строка формул относятся к ИИ-ассистенту и формулам (Premium); панели сводных таблиц, вычисляемых столбцов, графиков и ИИ сам MUI помечает как запланированные. См. [Pro и Premium](/x/data-grid/data-grid-pro-premium).
