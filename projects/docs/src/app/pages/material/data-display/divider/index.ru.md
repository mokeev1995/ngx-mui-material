Разделитель — тонкая линия, которая группирует содержимое. Разделители в списках (`List`, `ListItem`) появятся вместе с обёртками списков (этап 11).

Документация MUI: <https://mui.com/material-ui/react-divider/>.

## Варианты

`fullWidth` (по умолчанию), `inset` и `middle`.

{{ NgDocActions.demo('DividerVariantsDemo') }}

## Разделитель с текстом

Проецируемый текст стоит в линии; `textAlign` сдвигает его.

{{ NgDocActions.demo('DividerTextDemo') }}

## Вертикальный разделитель

`orientation="vertical"` с `flexItem` внутри flex-строки.

{{ NgDocActions.demo('DividerVerticalDemo') }}

## Песочница

{{ NgDocActions.playground('DividerPlayground') }}

## Особенности Angular

Горизонтальный разделитель рисует `<hr>`; с текстом или вертикальный — `div` с `role="separator"`.

## Доступность

Разделитель — это разделитель для вспомогательных технологий. Если он только украшение, задайте `role="presentation"`.

## API

`MuiDivider`. React API: <https://mui.com/material-ui/api/divider/>.
