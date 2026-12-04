Хлебные крошки показывают, где текущая страница находится в иерархии. `mui-breadcrumbs` — обёртка над MUI `Breadcrumbs`; её элементы — `mui-link` и `mui-typography`, положенные прямо в неё.

MUI документация: <https://mui.com/material-ui/react-breadcrumbs/>.

## Базовый пример

Ссылки ведут вверх по иерархии, последний элемент — обычный текст текущей страницы.

{{ NgDocActions.demo('BreadcrumbsBasicDemo') }}

## Разделитель

`separator` принимает строку (или `<ng-template reactSlot="separator">`).

{{ NgDocActions.demo('BreadcrumbsSeparatorDemo') }}

## Сворачивание пути

`maxItems` прячет середину длинного пути за кнопкой; `itemsBeforeCollapse` и `itemsAfterCollapse` задают, сколько элементов остаётся видно с каждого края.

{{ NgDocActions.demo('BreadcrumbsCollapsedDemo') }}

## Элементы из данных

`@for` и `@if` добавляют и убирают элементы; разделители следуют за ними.

{{ NgDocActions.demo('BreadcrumbsItemsDemo') }}

## Интеграция с роутером

Элементы `mui-link` тоже принимают `muiRouterLink`: элемент рисует `<a href>` и переходит через роутер. См. [Ссылки роутера](/integration/router-links).

{{ NgDocActions.demo('BreadcrumbsRouterDemo') }}

## Оформление

`sx` оформляет список; разделитель — строка или шаблон.

{{ NgDocActions.demo('BreadcrumbsCustomizationDemo') }}

## Песочница

{{ NgDocActions.playground('BreadcrumbsPlayground') }}

## Особенности Angular

- Элементы собирают сами крошки (ADR 0004), поэтому их можно разделять и сворачивать. Элементами становятся только `mui-link` и `mui-typography`, положенные прямо в `mui-breadcrumbs`; всё остальное в нём не выводится.
- У собранного элемента нет host-элемента в DOM, поэтому на нём работает только `(click)`; адрес ссылки задавайте через `href`.

## Доступность

Крошки выводят `nav` с упорядоченным списком. Задайте ему `aria-label`; последний элемент — текущая страница.

## API

`MuiBreadcrumbs`, `MuiLink`, `MuiTypography`. React API: <https://mui.com/material-ui/api/breadcrumbs/>.
