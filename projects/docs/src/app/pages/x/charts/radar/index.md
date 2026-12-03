`mui-radar-chart` compares several measures at once: each measure is an axis from the center, each series a shape across them. `radar` lists the measures (`metrics`) and their range.

MUI documentation: <https://mui.com/x/react-charts/radar/>.

## Basics

{{ NgDocActions.demo('RadarBasicDemo') }}

## Multi-series

{{ NgDocActions.demo('RadarMultiDemo') }}

## Series options

`fillArea` fills a series' shape, `hideMark` removes its dots.

{{ NgDocActions.demo('RadarSeriesDemo') }}

## Metrics

A metric is a name, or `{ name, min, max }` for its own range.

{{ NgDocActions.demo('RadarMetricsDemo') }}

## Grid

`shape` (`sharp` or `circular`), `divisions` and `stripeColor` (`null` for no stripes) draw the grid; `radar.startAngle` rotates the chart.

{{ NgDocActions.demo('RadarGridDemo') }}

## Axis values

Value labels along an axis come from the `RadarAxis` component of the chart composition (a later stage).

## Highlight

`highlight` is `'axis'` (the default: all values of one metric), `'series'` or `'none'`. With `'series'`, `[(highlightedItem)]` follows and sets the highlighted series.

{{ NgDocActions.demo('RadarHighlightDemo') }}

## Tooltip

The tooltip shows one metric or one series: `[slotProps]="{ tooltip: { trigger: 'item' } }"`; `'none'` hides it.

{{ NgDocActions.demo('RadarTooltipDemo') }}

## Click events

`(markClick)`, `(areaClick)` and `(axisClick)` emit the clicked point, series or metric.

{{ NgDocActions.demo('RadarClickDemo') }}
