Кнопки-переключатели включают и выключают опцию, а их группа выбирает одно значение или несколько. `mui-toggle-button-group` — контрол формы: подключайте `[(value)]`, `formControlName`, `ngModel` или `[formField]`.

Документация MUI: <https://mui.com/material-ui/react-toggle-button/>.

## Выбор одного значения

С `[exclusive]="true"` выбрана не больше чем одна кнопка: значение — `value` этой кнопки или `null`, если нажать выбранную кнопку ещё раз.

{{ NgDocActions.demo('ToggleButtonBasicDemo') }}

## Выбор нескольких значений

Без `exclusive` значение — массив выбранных значений.

{{ NgDocActions.demo('ToggleButtonMultipleDemo') }}

## Размер

{{ NgDocActions.demo('ToggleButtonSizeDemo') }}

## Цвет

{{ NgDocActions.demo('ToggleButtonColorDemo') }}

## Вертикальное расположение

{{ NgDocActions.demo('ToggleButtonVerticalDemo') }}

## Обязательный выбор

Чтобы одна опция была выбрана всегда, отклоните изменение на `null`: `value` группы — это `model()`, который уже принял новое значение, поэтому верните его (`group.value.set(view())`), а не просто пропускайте.

{{ NgDocActions.demo('ToggleButtonEnforceValueSetDemo') }}

## Отдельная кнопка

Сама по себе `mui-toggle-button` показывает `[selected]` и сообщает о нажатии через `(changed)` со своим `value`.

{{ NgDocActions.demo('ToggleButtonStandaloneDemo') }}

## Кастомизация

{{ NgDocActions.demo('ToggleButtonCustomizationDemo') }}

## Песочница

{{ NgDocActions.playground('ToggleButtonGroupPlayground') }}

## Особенности Angular

- **Формы.** Группе не нужны дополнительные атрибуты: `formControlName="align"`, `[(ngModel)]` или `[formField]="form.align"` задают значение, блокируют группу и помечают её touched, когда фокус уходит. Ошибки и валидация — в гайде Forms.
- В группе выбор решает группа: `(changed)` вложенной кнопки не срабатывает, используйте `(valueChange)` группы.
- MUI оформляет первую, среднюю и последнюю кнопки, пересчитывая детей группы; `mui-toggle-button-group` сама сообщает вложенным кнопкам их позицию, поэтому `@for` и `@if` работают.

## Доступность

У группы `role="group"`, у каждой кнопки — `aria-pressed`. Назовите группу через `aria-label`, как и каждую кнопку, в которой только иконка.

## API

`MuiToggleButtonGroup`, `MuiToggleButton`. React API: <https://mui.com/material-ui/api/toggle-button-group/>.
