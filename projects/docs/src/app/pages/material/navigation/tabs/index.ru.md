Вкладки переключают представления одного уровня, не уводя со страницы. `mui-tabs` — это `Tabs` из MUI; каждая вкладка — `mui-tab`. `mui-tab-scroll-button` — кнопка-стрелка прокручиваемых вкладок, нужна для своих `slots`.

Документация MUI: <https://mui.com/material-ui/react-tabs/>.

## Базовый пример

`[(value)]` хранит `value` выбранной вкладки; без `value` используется индекс вкладки. Панель показываете сами (`@switch` по значению).

{{ NgDocActions.demo('TabsBasicDemo') }}

## Цвета и недоступные вкладки

`textColor` и `indicatorColor` принимают `primary` или `secondary`; вкладку с `[disabled]` выбрать нельзя.

{{ NgDocActions.demo('TabsColoredDemo') }}

## На всю ширину и по центру

`variant="fullWidth"` растягивает вкладки на всю ширину; `[centered]` ставит их по центру.

{{ NgDocActions.demo('TabsVariantsDemo') }}

## Прокручиваемые

`variant="scrollable"` оставляет вкладки в одну строку; `scrollButtons="auto"` показывает стрелки, только когда они нужны.

{{ NgDocActions.demo('TabsScrollableDemo') }}

## Вертикальные

{{ NgDocActions.demo('TabsVerticalDemo') }}

## Значки

Значок передают как `<ng-template #icon>` внутри вкладки; `iconPosition` — `top`, `bottom`, `start` или `end`.

{{ NgDocActions.demo('TabsIconsDemo') }}

## Интеграция с роутером

Вкладки-навигация: каждая вкладка — ссылка, а `value` следует за текущим URL. `muiRouterLink` — в `ngx-mui-material/router`; см. [Ссылки роутера](/integration/router-links).

{{ NgDocActions.demo('TabsRouterDemo') }}

## Песочница

{{ NgDocActions.playground('TabsPlayground') }}

## Особенности Angular

- Вкладки собирает `mui-tabs` (ADR 0004): он задаёт каждой состояние `selected` и обработчик смены, поэтому кладите `mui-tab` прямо в `mui-tabs`; `@for` и `@if` работают. `mui-tab` вне `mui-tabs` вызовет ошибку в React: вкладке MUI нужны её вкладки.
- У собираемой вкладки нет `reactSlot`: значок передают как `<ng-template #icon>` (или входом `icon` строкой).
- `aria-label` и `aria-labelledby` у `mui-tabs` попадают на список вкладок, как в MUI.
- В примерах пока нет: вкладок-навигации с router-ссылками (гайд по Router, этап 18) и анимированного индикатора экспериментального API.

## Доступность

MUI даёт списку `role="tablist"`, а вкладкам `role="tab"` с `aria-selected` и переключает вкладки стрелками. Назовите список через `aria-label` и свяжите панели с вкладками через `aria-labelledby`.

## API

`MuiTabs`, `MuiTab`, `MuiTabScrollButton`, `MuiTabContext`, `MuiTabList`, `MuiTabPanel`. React API: <https://mui.com/material-ui/api/tabs/>.
