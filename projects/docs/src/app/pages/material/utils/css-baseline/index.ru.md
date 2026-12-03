`mui-css-baseline` сбрасывает стили браузера и применяет к странице фон и типографику темы; `mui-scoped-css-baseline` делает это только для своего содержимого; `mui-global-styles` добавляет любой глобальный CSS.

Документация MUI: <https://mui.com/material-ui/react-css-baseline/>.

## Базовые стили в области

{{ NgDocActions.demo('CssBaselineScopedDemo') }}

## Глобальные стили

{{ NgDocActions.demo('CssBaselineGlobalStylesDemo') }}

## Песочница

{{ NgDocActions.playground('CssBaselinePlayground') }}

## Особенности Angular

- Для всего приложения лучше `withCssBaseline()` в `provideMui()`: он встаёт внутрь темы при любом порядке аргументов. Эта документация его использует.
- `mui-css-baseline` и `mui-global-styles` не создают элемент.
- `mui-global-styles` принимает `styles`: объект, строку или функцию от темы.

## Доступность

Базовые стили задают удобные значения по умолчанию (сглаживание, box-sizing); семантику они не меняют.

## API

`MuiCssBaseline, MuiScopedCssBaseline, MuiGlobalStyles`. React API: <https://mui.com/material-ui/api/css-baseline/>.
