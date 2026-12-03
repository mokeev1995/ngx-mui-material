`mui-data-grid` — это Data Grid из MUI X (Community): таблица со встроенными сортировкой, фильтрацией, пагинацией, выбором и редактированием и показом только видимых строк. Обёртка оставляет свойства таблицы входами, управляемое состояние — моделями и добавляет шаблоны для ячеек, заголовков, редакторов и слотов. Нужен `@mui/x-data-grid`, импорт из `ngx-mui-material/x-data-grid`.

Документация MUI: <https://mui.com/x/react-data-grid/>.

## Базовый пример

Таблице достаточно `rows` и `columns`. Дайте родителю высоту или включите `autoHeight`.

{{ NgDocActions.demo('DataGridBasicDemo') }}

## Управляемое состояние

Каждая пара `x` и `onXChange` — модель: `[(sortModel)]`, `[(paginationModel)]`, `[(filterModel)]`, `[(rowSelectionModel)]`, `[(columnVisibilityModel)]`, `[(rowModesModel)]`, `[(cellModesModel)]` и `[(density)]`.

{{ NgDocActions.demo('DataGridModelsDemo') }}

## Шаблоны ячеек и заголовков

`<ng-template muiGridCell="field" let-params>` рисует ячейки колонки, `muiGridHeader` — её заголовок. Параметры ячейки или заголовка приходят неявной переменной. Шаблоны кладут в содержимое `mui-data-grid`; ваш массив `columns` не меняется.

{{ NgDocActions.demo('DataGridTemplatesDemo') }}

## Редактирование

Сделайте колонку `editable` и дважды щёлкните ячейку. `muiGridEditCell` заменяет редактор шаблоном; новое значение передайте таблице через `params.api.setEditCellValue(…)`. `processRowUpdate` получает изменённую строку и возвращает строку, которую нужно сохранить.

{{ NgDocActions.demo('DataGridEditingDemo') }}

## Оверлеи и слоты

`<ng-template muiGridSlot="noRowsOverlay">` (а также `loadingOverlay`, `noResultsOverlay`, `footer` и `toolbar`) заменяет эту часть таблицы. Шаблон `toolbar` показывает панель без `showToolbar`; компоненты панели — на странице [Data Grid Toolbar](/x/data-grid/data-grid-toolbar).

{{ NgDocActions.demo('DataGridOverlaysDemo') }}

## API-объект

`injectGridApiRef()` возвращает `{ apiRef, ready }`. Передайте `apiRef` таблице и обращайтесь к `apiRef.current`, когда `ready()` равен `true`.

{{ NgDocActions.demo('DataGridApiRefDemo') }}

## Песочница

{{ NgDocActions.playground('DataGridPlayground') }}

## Особенности Angular

- Таблица рисуется только в браузере; на сервере обёртка ничего не выводит (см. руководство по SSR).
- В jsdom нет вёрстки, поэтому там рисуются все строки страницы. Показ только видимых строк, изменение ширины колонок и навигацию с клавиатуры проверяют в настоящем браузере.
- Передавайте `columns` и `rows` стабильными ссылками (поле или сигнал), а не новым массивом при каждой проверке.
- Возможности Pro и Premium (закрепление, дерево, группировка строк, …) не входят в Community-таблицу и запланированы на потом.

## Доступность

Таблица следует паттерну ARIA grid: стрелки перемещают между ячейками, `Enter` начинает редактирование, `Пробел` выбирает строку. Подпишите её через `aria-label` или `aria-labelledby` на `mui-data-grid`; `id` попадает на корень таблицы.

## API

`MuiDataGrid`, `MuiGridCell`, `MuiGridEditCell`, `MuiGridHeader`, `MuiGridSlot` и `injectGridApiRef` из `ngx-mui-material/x-data-grid`. Свойства те же, что у [React-компонента](https://mui.com/x/api/data-grid/data-grid/).
