Выгрузите строки в CSV или напечатайте таблицу. Экспорт в Excel — возможность Premium.

Документация MUI: <https://mui.com/x/react-data-grid/export/>, <https://mui.com/x/react-data-grid/clipboard/>.

## CSV и печать

Поставьте `mui-grid-export-csv` и `mui-grid-export-print` в слот панели инструментов. Их `options` — параметры экспорта таблицы (`fileName`, `delimiter`, `utf8WithBom`, `allColumns`, `hideFooter`, …). Без панели вызывайте `apiRef.current.exportDataAsCsv()` или `exportDataAsPrint()`.

{{ NgDocActions.demo('DataGridExportBasicDemo') }}

## Копирование и вставка

Выбранные ячейки копируются по `Ctrl`/`Cmd` + `C`; `(clipboardCopy)` срабатывает с копируемым текстом. Вставка в таблицу — возможность Premium.

## Pro и Premium

Экспорт в Excel, вставка и буфер обмена для диапазонов ячеек — возможности Premium, см. [Pro и Premium](/x/data-grid/data-grid-pro-premium).
