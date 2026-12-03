`mui-line-chart` shows how values change along a continuous axis, usually time. Areas under the lines turn it into an area chart.

MUI documentation: <https://mui.com/x/react-charts/lines/>.

## Basics

A series is an array of numbers, one per x value. Here the values come from a `dataset`: each series reads its column with `dataKey`, the axis reads the labels the same way.

{{ NgDocActions.demo('LinesBasicDemo') }}

### Area and stacking

`area: true` fills the space under a line; series with the same `stack` are piled up. `showMark: false` hides the dots.

{{ NgDocActions.demo('LinesAreaDemo') }}

## Partial data

A `null` value leaves a gap in the line. `connectNulls: true` joins the points around it instead.

{{ NgDocActions.demo('LinesPartialDemo') }}

## Click events

A line chart has four outputs: `(markClick)`, `(lineClick)` and `(areaClick)` emit the series (and the point for a mark), `(axisClick)` emits the x value under the pointer.

{{ NgDocActions.demo('LinesClickDemo') }}

## Styling

`curve` sets the interpolation of a series (`linear`, `monotoneX`, `natural`, `step` …), `baseline` the bottom of its area, `grid` the grid lines. Style the parts with `sx` and the `MuiLineChart-line`, `MuiLineChart-area` and `MuiLineChart-mark` classes.

{{ NgDocActions.demo('LinesStylingDemo') }}

## Animation

Lines morph to the new values; `[skipAnimation]="true"` turns it off.

{{ NgDocActions.demo('LinesAnimationDemo') }}

## Composition

Composition of plots, axes and legends in your own SVG is the subject of the [chart composition](https://mui.com/x/react-charts/composition/) page of a later stage of this library: a chart element accepts no SVG children for now.

## Angular specifics

The inputs and the two-way bindings are those of `mui-bar-chart`: `[(highlightedItem)]`, `[(highlightedAxis)]`, `[(hiddenItems)]`, `[(tooltipItem)]`, `[(tooltipAxis)]`.
