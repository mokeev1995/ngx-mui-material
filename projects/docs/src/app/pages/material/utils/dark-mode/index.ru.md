`injectColorScheme()` отдаёт режим темы MUI с цветовыми схемами сигналами и `setMode` для его смены.

Документация MUI: <https://mui.com/material-ui/customization/dark-mode/>.

## Переключение режима

{{ NgDocActions.demo('DarkModeBasicDemo') }}

## Особенности Angular

- Нужна тема с `colorSchemes` и CSS-переменными: `createTheme({ cssVariables: true, colorSchemes: { dark: true } })` в `withMuiTheme()`. С любой другой темой `mode()` остаётся `undefined`.
- Сигналы: `mode`, `systemMode`, `colorScheme`; режимы — `light`, `dark`, `system`. Выбор MUI хранит в `localStorage`.
- Демо рисуется в области со своей темой (`provideMuiScope`), потому что у темы этой документации нет цветовых схем.

## Доступность

`system` следует настройке операционной системы: предлагайте его рядом с явными режимами.

## API

`injectColorScheme()`.
