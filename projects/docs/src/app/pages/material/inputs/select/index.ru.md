Select даёт выбрать один или несколько пунктов из списка. `mui-select` — это `Select` из Material UI как контрол формы (`[(value)]`, `formControlName`, `ngModel` или `[formField]`); пункты — вложенные `mui-menu-item`. `mui-native-select` — родной `<select>` браузера, а `mui-text-field` становится списком с `select`.

Документация MUI: <https://mui.com/material-ui/react-select/>.

## Базовый пример

Положите в `mui-select` по одному `mui-menu-item` на пункт; его `value` и есть значение списка. Оберните список в `mui-form-control` с `mui-input-label` и укажите `labelId`: метка всплывает, а поле получает имя для скринридеров. Между пунктами работает `@for`.

{{ NgDocActions.demo('SelectBasicDemo') }}

## Варианты

`variant` — `outlined` (по умолчанию), `filled` или `standard`. Задайте его у списка и у `mui-form-control`, чтобы метка и поле совпадали.

{{ NgDocActions.demo('SelectVariantsDemo') }}

## Метки и подсказки

`mui-form-helper-text` под списком добавляет подсказку. Без метки используйте `displayEmpty` и пункт с пустым `value` как заглушку, а списку задайте `aria-label`.

{{ NgDocActions.demo('SelectLabelsAndHelperTextDemo') }}

## Ширина по содержимому

По умолчанию меню по ширине равно полю. `autoWidth` подгоняет меню под самый широкий пункт.

{{ NgDocActions.demo('SelectAutoWidthDemo') }}

## Другие свойства

`disabled`, `error` и `required` окружающего `mui-form-control` доходят до списка; `readOnly` ставится на сам список. Если список привязан к форме, он так же следует её состоянию.

{{ NgDocActions.demo('SelectOtherPropsDemo') }}

## Управляемое открытие

`open` задаёт состояние меню снаружи; `(opened)` и `(closed)` сообщают об изменениях, так что состояние лежит в сигнале.

{{ NgDocActions.demo('SelectControlledOpenDemo') }}

## Множественный выбор

С `multiple` значение — массив, а меню остаётся открытым, пока пользователь выбирает. Привяжите `signal<string[]>`.

{{ NgDocActions.demo('SelectMultipleDemo') }}

## Нативный select

`mui-native-select` рисует родной `<select>`, который открывает системный выбор (удобно на сенсорных устройствах). Родной `<select>` принимает только настоящие `<option>`, поэтому пункты — данные: `options` — массив `{ value, label, disabled? }`.

{{ NgDocActions.demo('SelectNativeSelectDemo') }}

## Select в текстовом поле

`mui-text-field` с `select` берёт пункты из вложенных `mui-menu-item` и сохраняет `label`, `helperText` и показ ошибки формы. Значение — одно; для `multiple` используйте `mui-select`.

{{ NgDocActions.demo('SelectTextFieldSelectDemo') }}

## Оформление

Рамку и значок оформляют через `sx` и классы MUI.

{{ NgDocActions.demo('SelectCustomizationDemo') }}

## В формах

`mui-select`, `mui-native-select` и `mui-text-field` — контролы формы: ставьте на них `formControlName`, `ngModel` или `[formField]`. Они считаются затронутыми, когда фокус уходит, и показывают ошибку формы.

{{ NgDocActions.demo('SelectFormsDemo') }}

## Особенности Angular

- **Пункты собираются списком.** `Select` из MUI клонирует свои дочерние элементы, чтобы отметить выбранный и повесить обработчики клика, поэтому `mui-select` сам рисует вложенные `mui-menu-item` (ADR 0004). У `mui-menu-item` нет своего элемента в странице: `(click)` на нём не сработает, слушайте `(valueChange)` у списка.
- **Текст пункта читается один раз.** Список показывает текст выбранного пункта. Текст читается при создании пункта, поэтому если он потом изменится, поле продолжит показывать старый (само меню остаётся живым). Для вычисляемого вида используйте `renderValue`.
- **Пока не покрыто:** группировка через `ListSubheader` и примеры Customization (появятся вместе со списками и меню).

## Доступность

У поля роль `combobox`, а меню — `listbox`. Назовите список через `labelId` (видимая метка) или `aria-label`. Стрелки, Home, End и поиск по набору символов работают как в MUI.
