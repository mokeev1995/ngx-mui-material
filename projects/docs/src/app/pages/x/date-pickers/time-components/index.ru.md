`mui-time-picker` — текстовое поле с часами. Семейство такое же, как у выбора даты: `mui-desktop-time-picker` и `mui-mobile-time-picker` фиксируют один вариант, `mui-static-time-picker` встроен в страницу, а три «голых» часов работают сами по себе: стрелочные `mui-time-clock`, список `mui-digital-clock` и колонки `mui-multi-section-digital-clock`. Всё импортируется из `ngx-mui-material/x-date-pickers` и требует `withDatePickers()`.

Документация MUI: <https://mui.com/x/react-date-pickers/time-picker/>.

## Базовый пример

`[(value)]` хранит время как объект вашей библиотеки дат. Редактируется только часть со временем, дата остаётся прежней.

{{ NgDocActions.demo('TimeComponentsBasicDemo') }}

## Desktop и mobile

`mui-time-picker` выбирает вариант по указателю устройства. Desktop-вариант открывает колонки во всплывающем окне, mobile — стрелочные часы в диалоге.

{{ NgDocActions.demo('TimeComponentsResponsiveDemo') }}

## Статичный выбор

Без поля и всплывающего окна: часы с панелью, размещённые прямо на странице.

{{ NgDocActions.demo('TimeComponentsStaticDemo') }}

## Часы

Три вида часов делят одно значение. Стрелочным нужны указатель или клавиши-стрелки, остальные два перечисляют время.

{{ NgDocActions.demo('TimeComponentsClocksDemo') }}

## Части и шаги

`views` задаёт, какие части выбирает пользователь (часы, минуты, секунды, AM/PM), `ampm` переключает 12 и 24 часа, а `minutesStep` и `timeSteps` — дробность. `format` должен соответствовать частям.

{{ NgDocActions.demo('TimeComponentsViewsDemo') }}

## Валидация

`minTime`, `maxTime`, `shouldDisableTime` и `disablePast` ограничивают выбор. Выход `(errored)` сообщает причину (`minTime`, `maxTime`, `invalidDate` …) или `null`. В форме та же причина становится ошибкой контрола, см. [Валидация дат и времени](/integration/date-pickers-validation).

{{ NgDocActions.demo('TimeComponentsValidationDemo') }}

## Выходы

`(accept)` срабатывает, когда пользователь фиксирует значение, `(opened)` и `(closed)` следят за всплывающим окном, `[(view)]` — текущий вид. У статичного выбора и часов окна нет: «касание» определяется по `focusout`.
