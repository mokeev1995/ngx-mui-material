`mui-spark-line-chart` is a tiny chart without axes or legend, sized to sit next to text or in a table cell. It takes one array of numbers in `data`.

MUI documentation: <https://mui.com/x/react-charts/sparkline/>.

## Basics

`plotType="bar"` switches from a line to bars.

{{ NgDocActions.demo('SparklineBasicDemo') }}

## Line customization

`area` fills under the line, `curve` sets the interpolation.

{{ NgDocActions.demo('SparklineLineDemo') }}

## Interaction

`showTooltip` and `showHighlight` turn on the tooltip and the highlight; `valueFormatter` formats the value in the tooltip.

{{ NgDocActions.demo('SparklineInteractionDemo') }}

## Axis management

The x values are 0, 1, 2 … unless `xAxis` gives others (one axis object, not an array). `yAxis` with `min` and `max` fixes the range, so several sparklines share a scale.

{{ NgDocActions.demo('SparklineAxisDemo') }}

## Color customization

`color` takes a color, or a function of the color scheme (`'light'` or `'dark'`).

{{ NgDocActions.demo('SparklineColorDemo') }}

## Line width

A thick line is clipped at the edges of the chart; `disableClipping` shows it whole.

{{ NgDocActions.demo('SparklineWidthDemo') }}
