`mui-radar-chart` сравнивает сразу несколько показателей: каждый показатель — ось из центра, каждый ряд — фигура поверх них. `radar` перечисляет показатели (`metrics`) и их диапазон.

Документация MUI: <https://mui.com/x/react-charts/radar/>.

## Основы

{{ NgDocActions.demo('RadarBasicDemo') }}

## Несколько рядов

{{ NgDocActions.demo('RadarMultiDemo') }}

## Настройки ряда

`fillArea` заливает фигуру ряда, `hideMark` убирает точки.

{{ NgDocActions.demo('RadarSeriesDemo') }}

## Показатели

Показатель — имя или `{ name, min, max }` со своим диапазоном.

{{ NgDocActions.demo('RadarMetricsDemo') }}

## Сетка

`shape` (`sharp` или `circular`), `divisions` и `stripeColor` (`null` — без полос) рисуют сетку; `radar.startAngle` поворачивает график.

{{ NgDocActions.demo('RadarGridDemo') }}

## Значения на осях

Подписи значений вдоль оси даёт компонент `RadarAxis` из MUI, который библиотека пока не оборачивает.

## Выделение

`highlight` — `'axis'` (по умолчанию: все значения одного показателя), `'series'` или `'none'`. С `'series'` `[(highlightedItem)]` следует за выделенным рядом и задаёт его.

{{ NgDocActions.demo('RadarHighlightDemo') }}

## Подсказка

Подсказка показывает один показатель или один ряд: `[slotProps]="{ tooltip: { trigger: 'item' } }"`; `'none'` прячет её.

{{ NgDocActions.demo('RadarTooltipDemo') }}

## Клики

`(markClick)`, `(areaClick)` и `(axisClick)` выдают нажатую точку, ряд или показатель.

{{ NgDocActions.demo('RadarClickDemo') }}
