`mui-scatter-chart` расставляет точки по двум значениям, чтобы показать связь между ними. Ряд содержит точки `{ id, x, y }`.

Документация MUI: <https://mui.com/x/react-charts/scatter/>.

## Основы

{{ NgDocActions.demo('ScatterBasicDemo') }}

## Взаимодействие

Точки мелкие, поэтому подсказка и выделение следуют за ближайшей к указателю точкой. `hitAreaRadius` ограничивает это расстояние в пикселях; `'item'` реагирует только на точку прямо под указателем.

{{ NgDocActions.demo('ScatterInteractionDemo') }}

## Клик

`(itemClick)` выдаёт `{ type, seriesId, dataIndex }` точки.

{{ NgDocActions.demo('ScatterClickDemo') }}

## Пузырьковая диаграмма

`sizeValue` и `colorValue` точки несут ещё два значения. Ряд называет оси z, которые превращают их в размер (`sizeMap`) и цвет (`colorMap`) маркера.

{{ NgDocActions.demo('ScatterBubbleDemo') }}

## Оформление

`markerSize` задаёт размер точек ряда, `grid` — линии сетки, `colorMap` у оси красит точки по значению.

{{ NgDocActions.demo('ScatterStylingDemo') }}

## Свои маркеры

Рисовать точки своим компонентом можно через `slots` (см. страницу MUI).

## Производительность

`renderer="svg-batch"` рисует тысячи точек несколькими путями.

{{ NgDocActions.demo('ScatterPerformanceDemo') }}

## Композиция

Элемент графика не принимает SVG-детей. Чтобы расположить графики, оси, легенду или опорные линии самому, соберите график из частей: см. [композицию графиков](/x/charts/charts-composition).
