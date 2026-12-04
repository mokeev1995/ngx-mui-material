Текстовое поле нужно, чтобы вводить и редактировать текст. `mui-text-field` рисует `TextField` из Material UI: метку, поле ввода и подсказку в одном компоненте, в трёх вариантах. Это контрол формы: он работает с Signal Forms, Reactive Forms, template-driven формами и просто с `[(value)]` без дополнительных атрибутов. На этой же странице — кирпичики, из которых он собран: `mui-form-control`, `mui-input-label`, `mui-form-helper-text`, `mui-input-adornment`, `mui-input-base`, `mui-input`, `mui-filled-input` и `mui-outlined-input`.

Документация MUI: <https://mui.com/material-ui/react-text-field/>.

## Базовое поле

`variant` — `outlined` (по умолчанию), `filled` или `standard`. Задайте полю `label`.

{{ NgDocActions.demo('TextFieldBasicDemo') }}

## Свойства формы

Обычные атрибуты поля ввода — это inputs обёртки: `required`, `disabled`, `type`, `placeholder`, `helperText`, `autoComplete`. `required` добавляет звёздочку к метке. `readonly` оставляет значение доступным для чтения и выделения, но не для правки (так же ведёт себя поле формы, помеченное только для чтения).

{{ NgDocActions.demo('TextFieldFormPropsDemo') }}

## Валидация

`error` и `helperText` можно задать самому. Если поле привязано к форме, их можно не указывать: первая ошибка валидации появится как подсказка, когда поле тронуто (см. гайд Forms). Явные `error` и `helperText` всегда сильнее автоматических.

{{ NgDocActions.demo('TextFieldValidationDemo') }}

## Многострочное поле

`multiline` превращает поле в textarea. `rows` задаёт высоту, а `minRows` и `maxRows` дают ей расти вместе с текстом.

{{ NgDocActions.demo('TextFieldMultilineDemo') }}

## Выбор из списка

`select` делает поле выпадающим списком из `mui-menu-item`, как у `mui-select`. `variant`, `label` и `helperText` поля работают как обычно. Для нативного `<select>` возьмите `mui-native-select`.

{{ NgDocActions.demo('TextFieldSelectDemo') }}

## Декоративные элементы поля

MUI хранит их в `slotProps.input`. Обёртка упрощает это: `startAdornment` и `endAdornment` принимают строку или шаблон `<ng-template reactSlot="startAdornment">` с `mui-input-adornment` внутри. Контрол формы в состоянии `pending` добавляет индикатор загрузки после конечного элемента.

{{ NgDocActions.demo('TextFieldAdornmentsDemo') }}

## Размеры

`size` — `small` или `medium` (по умолчанию).

{{ NgDocActions.demo('TextFieldSizesDemo') }}

## Отступы

`margin` добавляет вертикальный отступ вокруг поля: `none`, `dense` или `normal`. В формах лучше использовать `gap` у flex или grid.

{{ NgDocActions.demo('TextFieldMarginDemo') }}

## На всю ширину

`[fullWidth]="true"` растягивает поле на ширину контейнера.

{{ NgDocActions.demo('TextFieldFullWidthDemo') }}

## Управляемое и неуправляемое поле

`[(value)]` — двустороннее связывание: поле показывает сигнал и записывает в него каждое изменение. Статичное `value` только задаёт начальный текст, дальше поле хранит состояние само. С директивой формы (`formControlName`, `[formControl]`, `ngModel`, `[formField]`) значением владеет форма, и `value` привязывать не нужно.

{{ NgDocActions.demo('TextFieldControlledDemo') }}

## Составные части

`mui-text-field` — короткий путь к `mui-form-control` с меткой, полем ввода и подсказкой. Соберите их сами, если нужна другая раскладка: `mui-form-control` передаёт `error`, `disabled`, `required` и `size` всему, что внутри, поэтому метка и подсказка реагируют вместе с полем.

{{ NgDocActions.demo('TextFieldComponentsDemo') }}

## Цвет

`color` принимает цвет палитры темы. Он виден, пока поле в фокусе; `[focused]="true"` включает его принудительно, как здесь.

{{ NgDocActions.demo('TextFieldColorDemo') }}

## Кастомизация

`sx` меняет одно поле, а тема (`components.MuiTextField`) — все сразу.

{{ NgDocActions.demo('TextFieldCustomizationDemo') }}

## Ограничения

Метка поля с `type` вроде `date`, с `placeholder` или с декоративным элементом может перекрыть текст: поставьте `slotProps.inputLabel.shrink` в `true`. Числовое поле всё равно возвращает текст: приводите его к числу сами или дождитесь `mui-number-field`.

## Песочница

{{ NgDocActions.playground('TextFieldPlayground') }}

## Особенности Angular

- **Формы.** `mui-text-field`, `mui-input`, `mui-filled-input`, `mui-outlined-input` и `mui-input-base` — контролы форм. Привяжите `formControlName`, `[formControl]`, `[(ngModel)]` или `[formField]`: значение, `disabled`, `required`, ошибки валидации и состояние ожидания идут из формы, а когда поле теряет фокус, оно помечается touched.

{{ NgDocActions.demo('TextFieldFormsDemo') }}

- `id`, `aria-*`, `title` и `tabindex` на host-элементе переходят на нативный `<input>`, а не на корень поля.
- Ввод синхронный: каждый символ попадает в значение формы до следующего нажатия клавиши.
- Булевы props привязываются как свойства: `[required]="true"`.

## Доступность

Всегда давайте полю видимую метку `label` или `aria-label`, если в дизайне её нет. Выводите ошибки через `helperText`, чтобы вспомогательные технологии читали их вместе с полем, и не полагайтесь только на красный цвет.

## API

`MuiTextField`, `MuiFormControl`, `MuiFormHelperText`, `MuiInputLabel`, `MuiInputAdornment`, `MuiInputBase`, `MuiInput`, `MuiFilledInput`, `MuiOutlinedInput`. React API: <https://mui.com/material-ui/api/text-field/>.
