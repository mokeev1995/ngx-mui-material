Short guides to the chart features shared by all chart types. Each one is a live example; MUI describes the same topics at <https://mui.com/x/react-charts/>.

## Legend

The legend lists the series. `hideLegend` removes it and `slotProps.legend.position` moves it around the chart.

{{ NgDocActions.demo('ChartsGuidesLegendDemo') }}

## Tooltip

`slotProps.tooltip.trigger` chooses what opens the tooltip: `item` shows one value, `axis` lists every series at the pointer position.

{{ NgDocActions.demo('ChartsGuidesTooltipDemo') }}

## Axes

`xAxis` and `yAxis` take arrays of axis definitions: the scale, labels, the data and the limits (`min`, `max`).

{{ NgDocActions.demo('ChartsGuidesAxesDemo') }}

## Dataset

Pass rows to `dataset` and point axes and series to their fields with `dataKey` instead of repeating arrays.

{{ NgDocActions.demo('ChartsGuidesDatasetDemo') }}

## Highlighting

`axisHighlight` draws a guide under the pointer: a line, a band or nothing for each axis.

{{ NgDocActions.demo('ChartsGuidesHighlightDemo') }}

## Toolbar

`showToolbar` adds the toolbar with the export actions of the chart.

{{ NgDocActions.demo('ChartsGuidesToolbarDemo') }}

## Localization

`localeText` replaces the texts of the chart, such as the empty-chart message.

{{ NgDocActions.demo('ChartsGuidesLocalizationDemo') }}

## Accessibility

Charts expose an accessible name through `desc` on the chart, and the plot can be driven from the keyboard unless `disableKeyboardNavigation` is set. Colors are not the only carrier of meaning when series have labels and the legend is shown.

## Brush

The brush selection (`brushConfig`) belongs to the zoom features of the Pro package; see the Charts Pro and Premium page.

## Performance

For many points set `skipAnimation`, use `renderer="svg-batch"` on bar charts and keep `series` and `xAxis` references stable: build them once instead of inside the template.

## Content Security Policy

The charts use Emotion for styles like the rest of the library: provide Angular's `CSP_NONCE` and `withStyledEngine` passes the same nonce to the chart styles. See the styled engine guide.

## Data Grid integration

A chart and a `mui-data-grid` can share the same rows: pass the grid's rows as `dataset` and use `dataKey` for the series, so one array feeds both.
