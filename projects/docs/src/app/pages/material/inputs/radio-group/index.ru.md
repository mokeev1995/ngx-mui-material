Группа радио позволяет выбрать ровно один вариант из набора. Контрол формы здесь — `mui-radio-group`: он хранит значение (`[(value)]`, `formControlName`, `ngModel` или `[formField]`), а `mui-radio` — один вариант. На странице также `mui-form-control-label` (метки) и `mui-form-label` (заголовок группы).

Документация MUI: <https://mui.com/material-ui/react-radio-button/>.

## Группа радио

`mui-radio-group` хранит выбранное значение: `[(value)]`, `formControlName`, `ngModel` или `[formField]`. У каждого `mui-radio` есть `value`; для метки оберните его в `mui-form-control-label`. `mui-form-label` называет группу.

{{ NgDocActions.demo('RadioGroupBasicDemo') }}

## Направление

`row` ставит радио в строку.

{{ NgDocActions.demo('RadioGroupDirectionDemo') }}

## Управляемая группа

`[(value)]` связывает выбранное значение с сигналом. Радио можно использовать и отдельно, с `[(checked)]`, вне группы.

{{ NgDocActions.demo('RadioGroupControlledDemo') }}

## Размер

`size` — `medium` (по умолчанию) или `small`. Задайте его у каждого `mui-radio`.

{{ NgDocActions.demo('RadioGroupSizeDemo') }}

## Цвет

`color` принимает цвет палитры темы.

{{ NgDocActions.demo('RadioGroupColorDemo') }}

## Положение метки

`labelPlacement` у `mui-form-control-label` переносит метку вокруг радио.

{{ NgDocActions.demo('RadioGroupLabelPlacementDemo') }}

## Показ ошибки

У радио нет своего цвета ошибки: показывайте ошибку на метке и подсказке в `mui-form-control` с `error`. В форме группа сообщает об ошибках так же.

{{ NgDocActions.demo('RadioGroupErrorDemo') }}

## В формах

Контрол формы — группа, а не отдельные радио: ставьте `formControlName`, `ngModel` или `[formField]` на `mui-radio-group`. `disable()` формы отключает все радио.

{{ NgDocActions.demo('RadioGroupFormsDemo') }}
