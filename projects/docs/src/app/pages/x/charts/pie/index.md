`mui-pie-chart` shows the parts of a whole. A series holds items `{ id, value, label }`; the labels go to the legend and the tooltip.

MUI documentation: <https://mui.com/x/react-charts/pie/>.

## Basics

{{ NgDocActions.demo('PieBasicDemo') }}

## Donut chart

`innerRadius` cuts out the middle. `paddingAngle` separates the arcs and `cornerRadius` rounds them.

{{ NgDocActions.demo('PieDonutDemo') }}

## Colors

`colors` replaces the palette of the chart; an item's own `color` wins over it.

{{ NgDocActions.demo('PieColorsDemo') }}

## Sizing

`outerRadius`, `startAngle`, `endAngle`, `cx` and `cy` place the pie in its box. Radii and centers take numbers (pixels) or percentages.

{{ NgDocActions.demo('PieSizingDemo') }}

## Labels

`arcLabel` writes on each arc: `'value'`, `'label'`, `'formattedValue'` or a function. `arcLabelMinAngle` hides labels on arcs too narrow for them.

{{ NgDocActions.demo('PieLabelsDemo') }}

## Highlight

`highlightScope` says what to highlight and what to fade; `highlighted` and `faded` change the look of those arcs. `[(highlightedItem)]` follows the pointer and can also set the highlight.

{{ NgDocActions.demo('PieHighlightDemo') }}

## Click event

`(itemClick)` emits `{ type, seriesId, dataIndex }` of the clicked arc.

{{ NgDocActions.demo('PieClickDemo') }}

## CSS

Target the `MuiPieChart-arc` and `MuiPieChart-arcLabel` classes from `sx`.

{{ NgDocActions.demo('PieCssDemo') }}

## Animation

Arcs grow to new values; `[skipAnimation]="true"` turns it off.

{{ NgDocActions.demo('PieAnimationDemo') }}

## Composition

Composition of plots, axes and legends in your own SVG is the subject of the [chart composition](https://mui.com/x/react-charts/composition/) page of a later stage of this library: a chart element accepts no SVG children for now.
