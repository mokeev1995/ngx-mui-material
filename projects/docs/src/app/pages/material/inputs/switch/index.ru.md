Переключатели включают и выключают одну настройку. `mui-switch` рисует `Switch` из Material UI как контрол формы (`[(checked)]`, `formControlName`, `ngModel` или `[formField]`); метку добавляйте через `mui-form-control-label`.

Документация MUI: <https://mui.com/material-ui/react-switch/>.

## Базовый пример

`mui-switch` работает и сам по себе: `checked` задаёт начальное состояние, `disabled` блокирует его. Если видимой метки нет, задайте `aria-label`: атрибут переедет на нативный input.

{{ NgDocActions.demo('SwitchBasicDemo') }}

## Метка

`mui-form-control-label` добавляет кликабельную метку рядом с `mui-switch`. Положите контрол внутрь: его `[(checked)]`, `formControlName` и `[formField]` продолжают работать. `disabled` и `required` метки доходят до контрола.

{{ NgDocActions.demo('SwitchLabelDemo') }}

## Размер

`size` — `medium` (по умолчанию) или `small`.

{{ NgDocActions.demo('SwitchSizeDemo') }}

## Цвет

`color` принимает цвет палитры темы: `primary` (по умолчанию), `secondary`, `success`, `warning`, `error`, `info` или `default`.

{{ NgDocActions.demo('SwitchColorDemo') }}

## Управляемый

`[(checked)]` связывает состояние с сигналом: его можно читать и менять. Без привязки контрол хранит состояние сам.

{{ NgDocActions.demo('SwitchControlledDemo') }}

## Группа

`mui-form-group` раскладывает несколько контролов; вместе с `mui-form-control`, `mui-form-label` и `mui-form-helper-text` получается подписанный набор. `row` ставит их в строку.

{{ NgDocActions.demo('SwitchFormGroupDemo') }}

## Положение метки

`labelPlacement` у `mui-form-control-label` — `end` (по умолчанию), `start`, `top` или `bottom`.

{{ NgDocActions.demo('SwitchLabelPlacementDemo') }}

## Оформление

Цвета задают через `sx` и классы MUI (`Mui-checked`, `MuiSwitch-track`); `icon` и `checkedIcon` заменяют содержимое бегунка.

{{ NgDocActions.demo('SwitchCustomizationDemo') }}

## В формах

`mui-switch` — контрол формы: ставьте на него `formControlName`, `ngModel` или `[formField]`, в том числе внутри `mui-form-control-label`. Значение — boolean.

{{ NgDocActions.demo('SwitchFormsDemo') }}
