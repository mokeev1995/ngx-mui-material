`mui-date-time-picker` объединяет календарь и часы в одном поле. «Родственники» — `mui-desktop-date-time-picker`, `mui-mobile-date-time-picker` и встроенный в страницу `mui-static-date-time-picker`. Импортируются из `ngx-mui-material/x-date-pickers`.

Документация MUI: <https://mui.com/x/react-date-pickers/date-time-picker/>.

## Базовый пример

Пользователь выбирает сначала день, затем время; печатать в поле тоже можно.

{{ NgDocActions.demo('DateTimeComponentsBasicDemo') }}

## Desktop и mobile

Desktop-вариант показывает календарь и колонки времени рядом во всплывающем окне, mobile — последовательно проводит по видам в диалоге. `mui-date-time-picker` выбирает вариант по указателю устройства.

{{ NgDocActions.demo('DateTimeComponentsResponsiveDemo') }}

## Статичный выбор

{{ NgDocActions.demo('DateTimeComponentsStaticDemo') }}

## Валидация

`minDateTime` и `maxDateTime` ограничивают момент целиком; границы отдельных выборов (`minDate`, `minTime` …) здесь тоже работают. `(errored)` сообщает причину, а в форме она становится ошибкой контрола, см. [Валидация дат и времени](/integration/date-pickers-validation).

{{ NgDocActions.demo('DateTimeComponentsValidationDemo') }}
