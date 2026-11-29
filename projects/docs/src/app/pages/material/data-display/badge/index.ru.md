Бейдж сидит на углу другого элемента и показывает число, статус или точку.

Документация MUI: <https://mui.com/material-ui/react-badge/>.

## Простой бейдж

`badgeContent` — число или текст в углу содержимого.

{{ NgDocActions.demo('BadgeBasicDemo') }}

## Цвет

`color` принимает цвет темы.

{{ NgDocActions.demo('BadgeColorDemo') }}

## Видимость бейджа

`invisible` скрывает бейдж с анимацией. Бейдж с `badgeContent` равным `0` скрывается сам.

{{ NgDocActions.demo('BadgeVisibilityDemo') }}

## Максимальное значение

Выше `max` (по умолчанию 99) бейдж показывает `99+`. `showZero` оставляет ноль видимым.

{{ NgDocActions.demo('BadgeMaxDemo') }}

## Точечный бейдж

`variant="dot"` — маленькая точка без содержимого.

{{ NgDocActions.demo('BadgeDotDemo') }}

## Перекрытие

`overlap="circular"` сдвигает бейдж внутрь для круглого содержимого.

{{ NgDocActions.demo('BadgeOverlapDemo') }}

## Расположение

`anchorOrigin` выбирает угол.

{{ NgDocActions.demo('BadgeAlignmentDemo') }}

## Песочница

{{ NgDocActions.playground('BadgePlayground') }}

## Особенности Angular

Проецируемое содержимое оборачивается корнем бейджа, поэтому кладите внутрь один элемент (иконку, аватар). `badgeContent` принимает строку или число; для сложного содержимого — `<ng-template reactSlot="badgeContent">`.

## Доступность

Бейдж только визуальный. Смысл передайте текстом для вспомогательных технологий, например `aria-label="4 непрочитанных сообщения"` на элементе, который он украшает.

## API

`MuiBadge`. React API: <https://mui.com/material-ui/api/badge/>.
