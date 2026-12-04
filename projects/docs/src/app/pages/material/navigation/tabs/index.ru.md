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

## Перенос длинных подписей

`[wrapped]="true"` позволяет длинной подписи перенестись на вторую строку, а не обрезаться.

{{ NgDocActions.demo('TabsWrappedDemo') }}

## Значки

Значок передают как `<ng-template #icon>` внутри вкладки; `iconPosition` — `top`, `bottom`, `start` или `end`.

{{ NgDocActions.demo('TabsIconsDemo') }}

## Интеграция с роутером

Вкладки-навигация: каждая вкладка — ссылка, а `value` следует за текущим URL. `muiRouterLink` — в `ngx-mui-material/router`; см. [Ссылки роутера](/integration/router-links).

{{ NgDocActions.demo('TabsRouterDemo') }}

## Экспериментальный API

`mui-tab-context`, `mui-tab-list` и `mui-tab-panel` — экспериментальный API вкладок из `@mui/lab`: контекст хранит выбранное значение, список показывает вкладки, а каждая панель показывает содержимое, когда выбрано её значение. Нужен `@mui/lab`, импорт из `ngx-mui-material/lab`; вкладки — тот же `mui-tab`. `[(value)]` на `mui-tab-context` хранит значение выбранной вкладки; у каждого `mui-tab` и его `mui-tab-panel` одно общее `value`.

{{ NgDocActions.demo('TabsLabDemo') }}

- `mui-tab-list` записывает выбранное значение обратно в контекст. Ещё у него есть выход `(changed)` с новым значением, а входы те же, что у `mui-tabs` (`variant`, `orientation`, `centered`, `scrollButtons`, …), кроме `value`.
- Список сам рендерит свои `mui-tab` и выдаёт каждому `id` и `aria-controls` его панели (ADR 0004).
- Панель рендерит содержимое, только пока выбрано её значение; `[keepMounted]="true"` оставляет его в DOM (скрытым).
- Контекст не показывает своего элемента, а `mui-tab-list` и `mui-tab-panel` требуют его как предка.

## Песочница

{{ NgDocActions.playground('TabsPlayground') }}

## Особенности Angular

- Вкладки собирает `mui-tabs` (ADR 0004): он задаёт каждой состояние `selected` и обработчик смены, поэтому кладите `mui-tab` прямо в `mui-tabs`; `@for` и `@if` работают. `mui-tab` вне `mui-tabs` вызовет ошибку в React: вкладке MUI нужны её вкладки.
- У собираемой вкладки нет `reactSlot`: значок передают как `<ng-template #icon>` (или входом `icon` строкой).
- `aria-label` и `aria-labelledby` у `mui-tabs` попадают на список вкладок, как в MUI.

## Доступность

MUI даёт списку `role="tablist"`, а вкладкам `role="tab"` с `aria-selected` и переключает вкладки стрелками. Назовите список через `aria-label` и свяжите панели с вкладками через `aria-labelledby`. Задайте `id` и `aria-controls` у каждого `mui-tab` атрибутами (`[attr.id]`, `[attr.aria-controls]`).

{{ NgDocActions.demo('TabsAccessibleDemo') }}

## API

`MuiTabs`, `MuiTab`, `MuiTabScrollButton`, `MuiTabContext`, `MuiTabList`, `MuiTabPanel`. React API: <https://mui.com/material-ui/api/tabs/>.
