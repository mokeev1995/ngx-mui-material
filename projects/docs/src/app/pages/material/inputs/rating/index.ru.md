Рейтинг позволяет выразить мнение числом звёзд. `mui-rating` рисует `Rating` из Material UI как контрол формы: `[(value)]`, `formControlName`, `ngModel` или `[formField]`; `null` — оценки ещё нет.

Документация MUI: <https://mui.com/material-ui/react-rating/>.

## Базовый рейтинг

`[(value)]` — выбранное число звёзд, `null`, пока ничего не выбрано. `max` — число звёзд (по умолчанию 5); повторный клик по выбранной звезде сбрасывает значение.

{{ NgDocActions.demo('RatingBasicDemo') }}

## Подсказка при наведении

`(changeActive)` выдаёт звезду под курсором (или `-1`, если её нет): этого хватает для подписи вроде «Хорошо».

{{ NgDocActions.demo('RatingHoverDemo') }}

## Размеры

`size` — `small`, `medium` (по умолчанию) или `large`.

{{ NgDocActions.demo('RatingSizesDemo') }}

## Половинки звёзд

`precision` равный `0.5` позволяет выбирать половинки звёзд.

{{ NgDocActions.demo('RatingPrecisionDemo') }}

## Настройка

`icon` и `emptyIcon` принимают строку или шаблон (`<ng-template reactSlot="icon">`); `sx` меняет цвета.

{{ NgDocActions.demo('RatingCustomizationDemo') }}

## В формах

`mui-rating` — контрол формы: `[formField]`, `formControlName` или `ngModel`. Он считается затронутым, когда теряет фокус; форма с `Validators.required` считает отсутствие оценки ошибкой.

{{ NgDocActions.demo('RatingFormsDemo') }}
