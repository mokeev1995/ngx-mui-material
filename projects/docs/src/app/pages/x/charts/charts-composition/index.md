The chart components (`mui-bar-chart`, `mui-line-chart` …) draw everything for you. When you need another layout, build the chart from its parts: a container that holds the data, plots that draw it, and axes, a grid, reference lines and a tooltip you place in the order you want.

MUI documentation: <https://mui.com/x/react-charts/composition/>.

## Container

`mui-charts-container` takes the chart options (`series`, `xAxis`, `yAxis`, `width`, `height` …) and draws the SVG. Put the parts you want inside it: plots (`mui-bar-plot`, `mui-line-plot`, `mui-area-plot`, `mui-mark-plot`, `mui-scatter-plot`, `mui-pie-plot`), `mui-charts-x-axis`, `mui-charts-y-axis`, `mui-charts-grid`, `mui-charts-reference-line`, `mui-charts-axis-highlight`, `mui-charts-clip-path` and `mui-charts-tooltip`. They are SVG elements, so the container collects them and draws them in the SVG in template order (ADR 0004, 0009); `@if` and `@for` add and remove them in place.

{{ NgDocActions.demo('ChartsCompositionContainerDemo') }}

## Data provider, wrapper and surface

`mui-charts-container` is a data provider and a surface in one. Split them when something that is not SVG needs the chart's data, such as an HTML legend: `mui-charts-data-provider` holds the data, `mui-charts-wrapper` lays out the HTML around the chart (`legendPosition`, `legendDirection`), `mui-charts-legend` is the legend and `mui-charts-surface` is the SVG that draws the plots.

{{ NgDocActions.demo('ChartsCompositionProviderDemo') }}

## Lines, areas and marks

The line chart's three layers are three plots: `mui-area-plot`, `mui-line-plot` and `mui-mark-plot`. Their order in the template is the stacking order.

{{ NgDocActions.demo('ChartsCompositionLinesDemo') }}

## Scatter

{{ NgDocActions.demo('ChartsCompositionScatterDemo') }}

## Pie

{{ NgDocActions.demo('ChartsCompositionPieDemo') }}

## Reference lines and highlight

`mui-charts-reference-line` draws a line at an `x` or a `y` value with an optional `label`. `mui-charts-axis-highlight` marks the axis value under the pointer.

{{ NgDocActions.demo('ChartsCompositionReferenceDemo') }}

## Angular specifics

- **Order.** The parts are drawn in template order. A part inside a nested component of the container is still found.
- **Only in the surface.** Plots, axes, the grid, reference lines, the axis highlight and the clip path need the SVG: outside `mui-charts-container` or `mui-charts-surface` they throw an error that says so. The legend and the tooltip are HTML and work anywhere inside a data provider or a container.
- **State.** `tooltipItem`, `highlightedItem` and the other state inputs follow the chart pages: leave them unset and the chart keeps its own state; bind `[(highlightedItem)]` to control it.
- **Nothing else inside.** Anything placed directly in a container or a surface that is not one of these parts is not rendered.

## Accessibility

The surface takes `title` and `desc`: they become the chart's accessible name and description. Keep them set when you compose a chart yourself, because the plots alone are not announced.
