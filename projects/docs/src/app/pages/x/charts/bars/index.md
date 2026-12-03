`mui-bar-chart` compares values by the length of bars. Data comes in through inputs: `series` (the values), `xAxis` and `yAxis` (the axes), or a `dataset` read by keys. Import it from `ngx-mui-material/x-charts`.

MUI documentation: <https://mui.com/x/react-charts/bars/>.

## Basics

Give each series a `data` array, and the category axis `scaleType: 'band'` with one label per value. Without a `width` the chart takes the width of its parent; set `height` explicitly.

{{ NgDocActions.demo('BarsBasicDemo') }}

## Bar size

`categoryGapRatio` is the empty space between groups, `barGapRatio` the space between bars of one group. Both belong to the band axis.

{{ NgDocActions.demo('BarsSizeDemo') }}

## Stacking

Series with the same `stack` string are drawn on top of each other. `stackOffset` decides how: `none` adds the values, `expand` scales each stack to 100 %, `diverging` sends negative values below zero.

{{ NgDocActions.demo('BarsStackingDemo') }}

## Layout

`layout="horizontal"` draws the bars from left to right. The band axis then goes to `yAxis`.

{{ NgDocActions.demo('BarsLayoutDemo') }}

## Customization

`grid` draws grid lines, `borderRadius` rounds the bar ends, and a `colorMap` on an axis colors each bar by its value or category. `sx` and the `MuiBarChart-*` classes style the rest.

{{ NgDocActions.demo('BarsCustomizationDemo') }}

## Labels

`barLabel: 'value'` writes the value on every bar. A function returns your own text, or `null` to skip a bar; `barLabelPlacement: 'outside'` moves the label past the end of the bar.

{{ NgDocActions.demo('BarsLabelsDemo') }}

## Click events

`(itemClick)` emits the clicked bar: `{ type, seriesId, dataIndex }`. `(axisClick)` emits the category under the pointer with the values of every series, even between the bars. The DOM event is not passed: listen with `(click)` on the element when you need it.

{{ NgDocActions.demo('BarsClickDemo') }}

## Animation

The bars move to their new values when the data changes. `[skipAnimation]="true"` turns it off; MUI also skips it for users who prefer reduced motion.

{{ NgDocActions.demo('BarsAnimationDemo') }}

## Performance

For hundreds of bars, `renderer="svg-batch"` draws a series as a few paths instead of one element per bar. Pointer interaction stays the same.

{{ NgDocActions.demo('BarsPerformanceDemo') }}

## Composition

Composition of plots, axes and legends in your own SVG is the subject of the [chart composition](https://mui.com/x/react-charts/composition/) page of a later stage of this library: a chart element accepts no SVG children for now.

## Angular specifics

- Inputs keep the MUI names and types (`BarChartProps`); pass new arrays to update the data, the chart redraws in place.
- `[(highlightedItem)]`, `[(highlightedAxis)]`, `[(hiddenItems)]`, `[(tooltipItem)]` and `[(tooltipAxis)]` are two-way. Left unbound, the chart keeps this state itself; to listen without taking control, use only the output, such as `(tooltipItemChange)`.
- `id` and `aria-*` set on the element go to the chart's SVG; `title` and `desc` describe the chart.
