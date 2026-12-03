`mui-pie-chart` показывает доли целого. Ряд содержит элементы `{ id, value, label }`; подписи попадают в легенду и подсказку.

Документация MUI: <https://mui.com/x/react-charts/pie/>.

## Основы

{{ NgDocActions.demo('PieBasicDemo') }}

## Кольцо

`innerRadius` вырезает середину. `paddingAngle` разделяет дуги, `cornerRadius` скругляет их.

{{ NgDocActions.demo('PieDonutDemo') }}

## Цвета

`colors` заменяет палитру графика; собственный `color` элемента важнее неё.

{{ NgDocActions.demo('PieColorsDemo') }}

## Размеры

`outerRadius`, `startAngle`, `endAngle`, `cx` и `cy` размещают круг в его области. Радиусы и центр — числа (пиксели) или проценты.

{{ NgDocActions.demo('PieSizingDemo') }}

## Подписи

`arcLabel` пишет на каждой дуге: `'value'`, `'label'`, `'formattedValue'` или результат функции. `arcLabelMinAngle` прячет подписи на слишком узких дугах.

{{ NgDocActions.demo('PieLabelsDemo') }}

## Выделение

`highlightScope` задаёт, что выделять и что приглушать; `highlighted` и `faded` меняют вид этих дуг. `[(highlightedItem)]` следует за указателем и может задавать выделение сам.

{{ NgDocActions.demo('PieHighlightDemo') }}

## Клик

`(itemClick)` выдаёт `{ type, seriesId, dataIndex }` нажатой дуги.

{{ NgDocActions.demo('PieClickDemo') }}

## CSS

Классы `MuiPieChart-arc` и `MuiPieChart-arcLabel` доступны из `sx`.

{{ NgDocActions.demo('PieCssDemo') }}

## Анимация

Дуги плавно меняют размер; `[skipAnimation]="true"` отключает анимацию.

{{ NgDocActions.demo('PieAnimationDemo') }}

## Композиция

Композиция графиков, осей и легенды в собственном SVG — тема страницы [композиции](https://mui.com/x/react-charts/composition/) следующего этапа библиотеки: пока элемент графика не принимает SVG-детей.
