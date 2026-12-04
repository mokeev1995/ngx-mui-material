Подсказка — короткий текст, который появляется при наведении на элемент или фокусе.

Документация MUI: <https://mui.com/material-ui/react-tooltip/>.

## Простая подсказка

`title` — текст; проецируемое содержимое показывает его при наведении и фокусе.

{{ NgDocActions.demo('TooltipBasicDemo') }}

## Расположение

`placement` принимает двенадцать положений.

{{ NgDocActions.demo('TooltipPositionedDemo') }}

## Стрелка

`arrow` добавляет указатель на элемент.

{{ NgDocActions.demo('TooltipArrowDemo') }}

## Управляемая подсказка

`open` с `(opened)` и `(closed)` позволяет решать, когда её показывать.

{{ NgDocActions.demo('TooltipControlledDemo') }}

## Переменная ширина

Заголовок — строка или шаблон для разметки. Длинный текст переносится сам.

{{ NgDocActions.demo('TooltipVariableWidthDemo') }}

## Следование за курсором

`followCursor` привязывает подсказку к указателю.

{{ NgDocActions.demo('TooltipFollowCursorDemo') }}

## Задержка

`enterDelay`, `leaveDelay` и `enterNextDelay` в миллисекундах.

{{ NgDocActions.demo('TooltipDelayDemo') }}

## Выключенные элементы

Выключенный контрол не выдаёт событий, поэтому подсказка не открылась бы. События получает якорь вокруг содержимого.

{{ NgDocActions.demo('TooltipDisabledDemo') }}

## Переходы

`slotProps.transition` передаёт props переходу, например `timeout`. Другой компонент перехода — React-компонент, его задают в `slots.transition`.

{{ NgDocActions.demo('TooltipTransitionsDemo') }}

## Триггеры

По умолчанию подсказка открывается по наведению и фокусу. `disableHoverListener`, `disableFocusListener` и `disableTouchListener` отключают триггеры; для клика привяжите `open` сами.

{{ NgDocActions.demo('TooltipTriggersDemo') }}

## Расстояние до якоря

Модификатор offset у popper сдвигает подсказку: первое число — вдоль края, второе меняет расстояние.

{{ NgDocActions.demo('TooltipDistanceDemo') }}

## Кастомизация

`slotProps.tooltip` и `slotProps.arrow` принимают `sx`, так что вид подсказки задаётся без переопределения темы.

{{ NgDocActions.demo('TooltipCustomizationDemo') }}

## Песочница

{{ NgDocActions.playground('TooltipPlayground') }}

## Особенности Angular

MUI нужен один измеримый дочерний элемент, к которому можно привязаться, поэтому `mui-tooltip` оборачивает содержимое в строчно-блочный `<span>` (якорь); он всегда `display: inline-block`, поэтому дочерний элемент на всю ширину сужается до содержимого. `id`, `aria-label` и другие DOM-атрибуты `mui-tooltip` попадают на этот span; `title` — текст подсказки. Заголовок — строка или `<ng-template reactSlot="title">`.

## Доступность

Подсказка показывается и при фокусе, и при наведении, скрывается по Escape. Строковый заголовок называет якорь (`aria-label`), если `describeChild` не делает его описанием; заголовок-шаблон не называет, поэтому элементу только с иконкой нужен свой `aria-label`. Не кладите в неё то, что требует клика.

## API

`MuiTooltip`. React API: <https://mui.com/material-ui/api/tooltip/>.
