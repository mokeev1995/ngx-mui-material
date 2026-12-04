Поле числа позволяет ввести число или менять его кнопками, стрелками клавиатуры и колёсиком мыши. В Material UI нет компонента `NumberField`: на его странице стилизуют числовое поле Base UI темой Material UI, и `mui-number-field` делает то же (ADR 0012). Нужен необязательный peer `@base-ui/react`. Импортируйте из `ngx-mui-material/number-field`. Значение — `number` или `null` у пустого поля; работает с `[(value)]`, `formControlName`, `ngModel` и `[formField]`.

Документация MUI: <https://mui.com/material-ui/react-number-field/>.

## Базовый пример

`label` и `helperText` работают как у текстового поля. Пока поле пустое, значение равно `null`.

{{ NgDocActions.demo('NumberFieldBasicDemo') }}

## Размеры

`size` — `medium` (по умолчанию) или `small`.

{{ NgDocActions.demo('NumberFieldSizesDemo') }}

## Границы и шаг

`min` и `max` ограничивают действия кнопок и клавиш и введённый текст, когда поле покидают. `step` — величина одного нажатия; с Shift берётся `largeStep`, с Alt — `smallStep`. `snapOnStep` округляет до кратного шагу.

{{ NgDocActions.demo('NumberFieldLimitsDemo') }}

## Формат и локаль

`format` принимает параметры `Intl.NumberFormat` (валюта, проценты, знаки после запятой), `locale` задаёт язык показанного текста. В модели остаётся обычное число.

{{ NgDocActions.demo('NumberFieldFormatDemo') }}

## В форме

Валидаторы формы (`required`, `min`, `max`) работают как у любого контрола; ошибка показывается после касания, текст берётся из `withMuiFormErrors()`. `incrementLabel` и `decrementLabel` переводят подписи кнопок.

{{ NgDocActions.demo('NumberFieldFormDemo') }}
