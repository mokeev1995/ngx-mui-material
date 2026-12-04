Typography выводит текст одним из стилей темы с подходящим семантическим элементом.

Документация MUI: <https://mui.com/material-ui/typography/>.

## Типы

`variant` выбирает один из стилей типографики темы; каждый соответствует семантическому элементу (`h1`–`h6`, `p` …).

{{ NgDocActions.demo('TypographyTypesDemo') }}

## Свойство component

`component` меняет элемент, не меняя внешний вид.

{{ NgDocActions.demo('TypographyComponentDemo') }}

## Сопоставление вариантов

`variantMapping` задаёт, каким HTML-элементом рисуется каждый вариант; по умолчанию `h1`–`h6` — заголовки, `body1` — `p`. Чтобы изменить один элемент, используйте `component`.

{{ NgDocActions.demo('TypographyVariantMappingDemo') }}

## Выравнивание и перенос

`align`, `gutterBottom`, `noWrap`, `color` и `sx` для обычных настроек.

{{ NgDocActions.demo('TypographyLayoutDemo') }}

## Песочница

{{ NgDocActions.playground('TypographyPlayground') }}

## Тема

Варианты типографики (шрифты, размеры, начертания) берутся из темы: задайте их в `typography` темы, которую вы передаёте в `withMuiTheme`. См. [Theming](/customization/theming).

## Особенности Angular

Заголовки на странице документа — это `mui-typography` с `component`, который соответствует структуре документа. Сами стили меняются темой (гайд Theming).

## Доступность

Элемент выбирайте по структуре, а `variant` — по виду: `component="h2"` с `variant="h5"` сохраняет правильную структуру.

## API

`MuiTypography`. React API: <https://mui.com/material-ui/api/typography/>.
