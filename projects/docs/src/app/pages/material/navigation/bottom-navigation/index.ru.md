`mui-bottom-navigation` — панель из 3–5 главных разделов для небольших экранов. Это обёртка над MUI `BottomNavigation`; каждый раздел — `mui-bottom-navigation-action`.

MUI документация: <https://mui.com/material-ui/react-bottom-navigation/>.

## Базовый пример

`[(value)]` хранит `value` выбранного действия. Иконка — `<ng-template #icon>` внутри действия.

{{ NgDocActions.demo('BottomNavigationBasicDemo') }}

## Подписи

Без `showLabels` подпись видна только у выбранного действия.

{{ NgDocActions.demo('BottomNavigationNoLabelsDemo') }}

## Интеграция с роутером

Каждое действие — ссылка, а `value` навигации следует за текущим URL. См. [Ссылки роутера](/integration/router-links).

{{ NgDocActions.demo('BottomNavigationRouterDemo') }}

## Закреплённая панель

Закрепите панель внизу через `position: fixed` в `sx`; здесь она закреплена внутри блока демо.

{{ NgDocActions.demo('BottomNavigationFixedDemo') }}

## Песочница

{{ NgDocActions.playground('BottomNavigationPlayground') }}

## Особенности Angular

- Действия собирает сама панель (ADR 0004): она задаёт каждому состояние `selected` и обработчик клика, поэтому кладите их прямо в `mui-bottom-navigation`; `@for` и `@if` работают.
- У собранного действия нет `reactSlot`: иконку передают как `<ng-template #icon>` (или строкой во входе `icon`).
- Чтобы закрепить панель внизу страницы, задайте позицию через `sx` (`position: 'fixed', bottom: 0, left: 0, right: 0`).

## Доступность

У каждого действия нужен `label`, даже когда `showLabels` выключен: это доступное имя.

## API

`MuiBottomNavigation`, `MuiBottomNavigationAction`. React API: <https://mui.com/material-ui/api/bottom-navigation/>.
