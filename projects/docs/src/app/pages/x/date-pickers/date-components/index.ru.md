`mui-date-picker` — текстовое поле с календарём. Его «родственники» делят то же самое по устройству или по части: `mui-desktop-date-picker` и `mui-mobile-date-picker`, всегда видимый `mui-static-date-picker` и отдельные календари `mui-date-calendar`, `mui-month-calendar` и `mui-year-calendar`. `mui-picker-day` — кнопка дня для своих слотов. Всё импортируется из `ngx-mui-material/x-date-pickers`.

Документация MUI: <https://mui.com/x/react-date-pickers/date-picker/>.

## Базовый пример

`[(value)]` хранит дату. В поле можно печатать, кнопка открывает календарь.

{{ NgDocActions.demo('DateComponentsBasicDemo') }}

## Desktop и mobile

`mui-date-picker` выбирает вариант по указателю устройства (`desktopModeMediaQuery`). Чтобы зафиксировать вариант, берите компоненты напрямую: всплывающее окно для desktop, диалог для mobile.

{{ NgDocActions.demo('DateComponentsResponsiveDemo') }}

## Статичный пикер

У статичного пикера нет поля и всплывающего окна: это календарь с панелью, размещённый прямо на странице.

{{ NgDocActions.demo('DateComponentsStaticDemo') }}

## Календари

Календари — строительные блоки пикеров, они работают и сами по себе. Здесь у них общее значение.

{{ NgDocActions.demo('DateComponentsCalendarsDemo') }}

## Виды

`views` задаёт, какие части даты выбирает пользователь, а `openTo` — какая открывается первой. Согласуйте с ними `format`.

{{ NgDocActions.demo('DateComponentsViewsDemo') }}

## Проверка значения

`minDate`, `maxDate`, `disablePast`, `disableFuture` и `shouldDisableDate` ограничивают выбор. Событие `(errored)` сообщает причину (`minDate`, `maxDate`, `shouldDisableDate`, `invalidDate` …) или `null`.

{{ NgDocActions.demo('DateComponentsValidationDemo') }}

## Формы

Пикеры работают с Reactive Forms, `ngModel` и Signal Forms без лишних атрибутов. Обязательный контрол показывает ошибку после касания; пикер считается тронутым, когда поле теряет фокус или закрывается всплывающее окно.

{{ NgDocActions.demo('DateComponentsFormsDemo') }}

## Часовые пояса

`timezone` задаёт часовой пояс показа; сам момент времени не меняется. С Day.js сначала подключите плагины `utc` и `timezone`.

{{ NgDocActions.demo('DateComponentsTimezoneDemo') }}

## Быстрый выбор

Передайте `PickersShortcuts` в слот `shortcuts` и перечислите пункты в `slotProps.shortcuts`.

{{ NgDocActions.demo('DateComponentsShortcutsDemo') }}

## Кнопка открытия

`slotProps.openPickerButton` и `slotProps.textField` настраивают кнопку и поле.

{{ NgDocActions.demo('DateComponentsOpenButtonDemo') }}

## События

`(accept)` срабатывает, когда пользователь подтвердил значение, `(opened)` и `(closed)` следят за окном, `(monthChange)` и `(yearChange)` — за календарём, `[(view)]` — текущий вид. У статичного пикера и календарей нет окна: касание определяется по `focusout`.
