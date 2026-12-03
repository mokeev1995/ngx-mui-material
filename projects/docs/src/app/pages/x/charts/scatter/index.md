`mui-scatter-chart` places points by two values, to show how they relate. A series holds points `{ id, x, y }`.

MUI documentation: <https://mui.com/x/react-charts/scatter/>.

## Basics

{{ NgDocActions.demo('ScatterBasicDemo') }}

## Interaction

Points are small, so the tooltip and the highlight follow the point closest to the pointer. `hitAreaRadius` limits that distance in pixels; `'item'` reacts only to the point under the pointer.

{{ NgDocActions.demo('ScatterInteractionDemo') }}

## Click event

`(itemClick)` emits `{ type, seriesId, dataIndex }` of the point.

{{ NgDocActions.demo('ScatterClickDemo') }}

## Bubble chart

`sizeValue` and `colorValue` of a point carry two more values. The series names the z axes that turn them into a marker size (`sizeMap`) and a color (`colorMap`).

{{ NgDocActions.demo('ScatterBubbleDemo') }}

## Styling

`markerSize` sets the size of a series' points, `grid` the grid lines, a `colorMap` on an axis colors points by value.

{{ NgDocActions.demo('ScatterStylingDemo') }}

## Plot customization

Drawing points with your own component goes through `slots` (see the MUI page).

## Performance

`renderer="svg-batch"` draws thousands of points as a few paths.

{{ NgDocActions.demo('ScatterPerformanceDemo') }}

## Composition

A chart element accepts no SVG children. To place plots, axes, a legend or reference lines yourself, build the chart from its parts: see [chart composition](/x/charts/charts-composition).
