Чекбоксы позволяют выбрать один или несколько пунктов из набора. `mui-checkbox` рисует `Checkbox` из Material UI как контрол формы (`[(checked)]`, `formControlName`, `ngModel` или `[formField]`). На странице также `mui-form-control-label`, который добавляет метку к флажку, переключателю или радио, и `mui-form-group`, который раскладывает набор таких контролов.

Документация MUI: <https://mui.com/material-ui/react-checkbox/>.

## Базовый пример

`mui-checkbox` работает и сам по себе: `checked` задаёт начальное состояние, `disabled` блокирует его. Если видимой метки нет, задайте `aria-label`: атрибут переедет на нативный input.

{{ NgDocActions.demo('CheckboxBasicDemo') }}

## Метка

`mui-form-control-label` добавляет кликабельную метку рядом с `mui-checkbox`. Положите контрол внутрь: его `[(checked)]`, `formControlName` и `[formField]` продолжают работать. `disabled` и `required` метки доходят до контрола.

{{ NgDocActions.demo('CheckboxLabelDemo') }}

## Размер

`size` — `medium` (по умолчанию) или `small`. Для других размеров задайте размер значка через `sx`.

{{ NgDocActions.demo('CheckboxSizeDemo') }}

## Цвет

`color` принимает цвет палитры темы: `primary` (по умолчанию), `secondary`, `success`, `warning`, `error`, `info` или `default`.

{{ NgDocActions.demo('CheckboxColorDemo') }}

## Управляемый

`[(checked)]` связывает состояние с сигналом: его можно читать и менять. Без привязки контрол хранит состояние сам.

{{ NgDocActions.demo('CheckboxControlledDemo') }}

## Неопределённое состояние

Родительский чекбокс показывает `indeterminate`, когда выбраны не все дочерние. Состояние ваше: вычислите его из дочерних.

{{ NgDocActions.demo('CheckboxIndeterminateDemo') }}

## Группа

`mui-form-group` раскладывает несколько контролов; вместе с `mui-form-control`, `mui-form-label` и `mui-form-helper-text` получается подписанный набор. `row` ставит их в строку.

{{ NgDocActions.demo('CheckboxFormGroupDemo') }}

## Положение метки

`labelPlacement` у `mui-form-control-label` — `end` (по умолчанию), `start`, `top` или `bottom`.

{{ NgDocActions.demo('CheckboxLabelPlacementDemo') }}

## Значки

`icon`, `checkedIcon` и `indeterminateIcon` передавайте как `<ng-template reactSlot="icon">` с элементом-иконкой внутри (строка сломает MUI: он клонирует значок).

{{ NgDocActions.demo('CheckboxIconDemo') }}

## Оформление

Цвета и размеры задают через `sx` и классы MUI (`Mui-checked`, `MuiSvgIcon-root`).

{{ NgDocActions.demo('CheckboxCustomizationDemo') }}

## В формах

`mui-checkbox` — контрол формы: ставьте на него `formControlName`, `ngModel` или `[formField]`, в том числе внутри `mui-form-control-label`. Значение — boolean.

{{ NgDocActions.demo('CheckboxFormsDemo') }}
