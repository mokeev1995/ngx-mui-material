Список — столбец связанных строк: текст, иконки, аватары и действия. `mui-list` рисует `List` из MUI; строки — `mui-list-item`, `mui-list-item-button` и `mui-list-subheader`, а внутри них — `mui-list-item-icon`, `mui-list-item-avatar` и `mui-list-item-text`.

Документация MUI: <https://mui.com/material-ui/react-list/>.

## Простой список

Навигационный список из кнопок. `mui-list-item-button` — кликабельная строка; чтобы получить настоящие `ul > li`, оберните её в `mui-list-item` с `disablePadding`.

{{ NgDocActions.demo('ListBasicDemo') }}

## Вложенный список

Список внутри элемента списка. Положите его в тот же `mui-list-item`, что и кнопку, которая его открывает; показывает и прячет его `@if`.

{{ NgDocActions.demo('ListNestedDemo') }}

## Список папок

Аватар, основная и вторичная строки.

{{ NgDocActions.demo('ListFolderDemo') }}

## Выбранный элемент

`selected` отмечает текущую строку.

{{ NgDocActions.demo('ListSelectedDemo') }}

## Список с флажками

Флажок в конце каждой строки. Он кладётся в `<ng-template #secondaryAction>` внутри `mui-list-item`.

{{ NgDocActions.demo('ListControlsDemo') }}

## Закреплённый подзаголовок

Подзаголовки остаются сверху при прокрутке списка; `disableSticky` отключает это.

{{ NgDocActions.demo('ListStickyDemo') }}

## Разделители

`divider` у `mui-list-item` рисует линию под строкой. Для отдельной линии положите `mui-divider` внутрь `mui-list-item` (`variant="inset"` выравнивает её по тексту): голый `li`-разделитель прямо в списке проверки доступности отвергают.

{{ NgDocActions.demo('ListDividersDemo') }}

## Интеграция с роутером

Кнопка элемента списка становится ссылкой; `muiRouterLinkActive="selected"` подсвечивает ту, что совпала с URL. См. [Ссылки роутера](/integration/router-links).

{{ NgDocActions.demo('ListRouterDemo') }}

## Список с переключателями

`mui-switch` в шаблоне `secondaryAction` пункта превращает список в панель настроек.

{{ NgDocActions.demo('ListSwitchDemo') }}

## Выравнивание содержимого

`alignItems="flex-start"` прижимает аватар к верху многострочного пункта.

{{ NgDocActions.demo('ListAlignItemsDemo') }}

## Отступы по бокам

`disableGutters` убирает горизонтальные отступы пункта; в первом списке они сохранены.

{{ NgDocActions.demo('ListGuttersDemo') }}

## Оформление

Части оформляют через `sx` и классы MUI (`.MuiListItemButton-root`, `.Mui-selected`).

{{ NgDocActions.demo('ListCustomizationDemo') }}

## Интерактивный список

Переключатели меняют список: плотная раскладка и вторичный текст; удаление элемента обновляет сигнал.

{{ NgDocActions.demo('ListInteractiveDemo') }}

## Песочница

{{ NgDocActions.playground('ListPlayground') }}

## Особенности Angular

`mui-list` сам рисует свои строки (собираемые дети, ADR 0004): в DOM обычные `ul > li`, а не элемент-обёртка на каждую строку. Строки — это `mui-list-item`, `mui-list-item-button`, `mui-list-subheader` и `mui-divider`, где бы они ни стояли в шаблоне (в `@for`, `@if` или в вашем компоненте). Всё остальное, что лежит прямо в `mui-list`, не рисуется: положите это внутрь `mui-list-item`.

- `(click)` на строке работает, как на любом элементе.
- Действие в конце строки (`secondaryAction`) задаётся через `<ng-template #secondaryAction>` внутри `mui-list-item`, а не через `reactSlot`.
- Внутри `mui-list-item` остальные обёртки (`mui-list-item-button`, `mui-list-item-text`, вложенный `mui-list`) работают как обычно.

## Доступность

Навигационному списку задайте `component="nav"` и `aria-label`. `ul` из строк озвучивается как список с числом элементов; не оборачивайте строки в лишние элементы.

## API

`MuiList`, `MuiListItem`, `MuiListItemButton`, `MuiListItemIcon`, `MuiListItemAvatar`, `MuiListItemText`, `MuiListSubheader`. React API: <https://mui.com/material-ui/api/list/>, <https://mui.com/material-ui/api/list-item/>, <https://mui.com/material-ui/api/list-item-button/>.
