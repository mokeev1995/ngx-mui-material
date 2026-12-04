Autocomplete — текстовое поле со списком подсказок. `mui-autocomplete` — это `Autocomplete` из Material UI как контрол формы (`[(value)]`, `formControlName`, `ngModel` или `[formField]`). Поле ввода по умолчанию — текстовое; на странице также есть `createFilterOptions`, фабрика фильтров MUI, которую `ngx-mui-material/material` реэкспортирует.

Документация MUI: <https://mui.com/material-ui/react-autocomplete/>.

## Базовый пример

`options` — массив, `label` подписывает поле. Значение — выбранный вариант или `null`, пока ничего не выбрано. `placeholder`, `helperText` и `variant` уходят в текстовое поле.

{{ NgDocActions.demo('AutocompleteBasicDemo') }}

## Варианты

Варианты могут быть объектами. Текст берётся из `label`, если не задан `getOptionLabel`. Объекты сравниваются по ссылке: задайте `isOptionEqualToValue`, когда значение — копия варианта, например после восстановления из формы.

{{ NgDocActions.demo('AutocompleteOptionsDemo') }}

## Управляемые состояния

Значение (`[(value)]`) и текст поля (`inputValue`, обновляется из `(inputChange)`) — отдельные состояния. `(inputChange)` выдаёт `{ value, reason }`, где `reason` говорит, что сделал пользователь: ввёл текст, выбрал вариант или очистил поле.

{{ NgDocActions.demo('AutocompleteControllableStatesDemo') }}

## Свободный ввод

`freeSolo` позволяет вводить текст, которого нет среди вариантов; значением тогда становится эта строка. В паре с `disableClearable` получается поле поиска.

{{ NgDocActions.demo('AutocompleteFreeSoloDemo') }}

## Группы

`groupBy` возвращает группу варианта. Держите варианты отсортированными по группам, иначе заголовки повторятся.

{{ NgDocActions.demo('AutocompleteGroupedDemo') }}

## Недоступные варианты

`getOptionDisabled` помечает варианты, которые нельзя выбрать.

{{ NgDocActions.demo('AutocompleteDisabledOptionsDemo') }}

## Несколько значений

С `multiple` значение — массив, а выбранное показывается чипами. Привяжите `signal<string[]>`; `limitTags` сворачивает чипы, `disableCloseOnSelect` не закрывает список.

{{ NgDocActions.demo('AutocompleteMultipleDemo') }}

## Размеры и варианты вида

`size` — `medium` или `small`. `variant` (`outlined`, `filled`, `standard`) уходит в текстовое поле.

{{ NgDocActions.demo('AutocompleteSizesDemo') }}

## Свой вид вариантов

`<ng-template #option let-option>` внутри `mui-autocomplete` рисует каждый вариант: шаблон получает вариант как неявное значение, а свойства MUI (key, обработчики, `aria-selected`) попадают на `<li>`, который обёртка создаёт вокруг него.

{{ NgDocActions.demo('AutocompleteCustomOptionDemo') }}

## Асинхронные запросы

Загружайте варианты по мере ввода: держите текст из `(inputChange)` в сигнале, сделайте из него `resource()` и передайте в `loading` его `isLoading()`. Если фильтрует сервер, задайте `filterOptions`, возвращающий варианты без изменений.

{{ NgDocActions.demo('AutocompleteAsynchronousRequestsDemo') }}

## Зафиксированные значения

Часть выбранных значений нельзя удалить: возвращайте их в `(valueChange)`.

{{ NgDocActions.demo('AutocompleteFixedOptionsDemo') }}

## Свой фильтр

`filterOptions` заменяет фильтр по умолчанию: здесь вариант должен начинаться с введённого текста.

{{ NgDocActions.demo('AutocompleteCustomFilterDemo') }}

## Подсветка при вводе

`(inputChange)` отдаёт введённый текст; шаблон `option` выделяет совпадающую часть варианта.

{{ NgDocActions.demo('AutocompleteHighlightsDemo') }}

## Флажки в списке

`mui-checkbox` в шаблоне `option` показывает выбранное; `disableCloseOnSelect` не закрывает список.

{{ NgDocActions.demo('AutocompleteCheckboxesDemo') }}

## В формах

`mui-autocomplete` — контрол формы: ставьте на него `formControlName`, `ngModel` или `[formField]`. Он считается затронутым при потере фокуса и показывает ошибку формы и её сообщение.

{{ NgDocActions.demo('AutocompleteFormsDemo') }}

## Особенности Angular

- **Свой ввод.** `renderInput` принимает функцию, как в MUI, и заменяет текстовое поле по умолчанию.
- **`inputValue` — не model.** Переключение поля между неуправляемым и управляемым режимом вызывает предупреждение React, поэтому `inputValue` — обычный input, а `(inputChange)` — output; нужен текст — держите его в сигнале.
- **Пока не покрыто:** демо MUI Fixed options, Checkboxes, Search as you type с подсветкой, Virtualization, Country select, Custom filter и Hint. Нужные им части (`renderTags`, `renderGroup`, `filterOptions`) работают как inputs.

## Доступность

У поля роль `combobox`, а у списка — `listbox`. Дайте полю видимую метку `label` или `aria-label`; стрелки, Enter и Escape работают как в MUI.
