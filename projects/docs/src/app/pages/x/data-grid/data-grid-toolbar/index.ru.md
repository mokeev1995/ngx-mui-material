Панель инструментов Data Grid собирается из небольших компонентов: `mui-grid-toolbar`, кнопки панелей колонок и фильтров, кнопки экспорта и быстрый фильтр. Их кладут в шаблон `muiGridSlot="toolbar"` внутри `mui-data-grid`, и таблица сама показывает панель.

Документация MUI: <https://mui.com/x/react-data-grid/components/toolbar/>.

## Базовый пример

Панели колонок и фильтров, экспорт в CSV и быстрый фильтр. Быстрый фильтр состоит из кнопки, поля ввода и кнопки сброса.

{{ NgDocActions.demo('DataGridToolbarBasicDemo') }}

## Своя панель

В панель можно положить любое содержимое. `mui-grid-toolbar-button` — кнопка в стиле остальных, `(click)` на ней работает, как на любой обёртке.

{{ NgDocActions.demo('DataGridToolbarCustomDemo') }}

## Особенности Angular

Эти компоненты берут таблицу из React-контекста, поэтому работают только внутри шаблона `toolbar` (или другого слота таблицы), а не рядом с ней. Шаблон рисуется внутри таблицы, поэтому контекст там есть. Имена начинаются с `Grid` (`MuiGridToolbar`, `MuiGridExportCsv`, …), чтобы не пересекаться с `mui-toolbar` из Material UI.

## Доступность

У панели `role="toolbar"`, фокус между кнопками переносится стрелками. Кнопки поиска и сброса в быстром фильтре показывают только иконку, поэтому дайте каждой `aria-label`.

## API

`MuiGridToolbar`, `MuiGridToolbarButton`, `MuiGridColumnsPanelTrigger`, `MuiGridFilterPanelTrigger`, `MuiGridExportCsv`, `MuiGridExportPrint`, `MuiGridQuickFilter`, `MuiGridQuickFilterControl`, `MuiGridQuickFilterClear`, `MuiGridQuickFilterTrigger` из `ngx-mui-material/x-data-grid`. Свойства те же, что у [React-компонентов](https://mui.com/x/api/data-grid/toolbar/).
