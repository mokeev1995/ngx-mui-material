`mui-date-field` — редактируемый текст даты из пикеров, но без календаря: пользователь печатает или переходит по секциям (день, месяц, год) с клавиатуры. `mui-time-field` и `mui-date-time-field` — то же самое для времени и для даты со временем.

Документация MUI: <https://mui.com/x/react-date-pickers/fields/>.

## Базовый пример

{{ NgDocActions.demo('DateFieldsBasicDemo') }}

## Формат

`format` задаёт порядок и разделители секций, `formatDensity` — отступы вокруг них. Формат по умолчанию берётся из локали адаптера.

{{ NgDocActions.demo('DateFieldsFormatDemo') }}

## Время и дата-время

{{ NgDocActions.demo('DateFieldsTimeDemo') }}

## Формы

Поле — контрол формы, как и пикеры: состояния «обязательное», «отключено» и «ошибка» следуют за формой.

{{ NgDocActions.demo('DateFieldsFormsDemo') }}
