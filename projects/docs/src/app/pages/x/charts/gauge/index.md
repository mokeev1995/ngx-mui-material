`mui-gauge` shows one value on an arc between `valueMin` and `valueMax` (0 and 100 by default). `mui-gauge-container` is the same gauge, empty, for building your own from parts.

MUI documentation: <https://mui.com/x/react-charts/gauge/>.

## Basics

{{ NgDocActions.demo('GaugeBasicDemo') }}

## Arc configuration

`startAngle` and `endAngle` (degrees, 0 at the top, clockwise) set the arc, `innerRadius` and `outerRadius` its thickness, `cornerRadius` its ends.

{{ NgDocActions.demo('GaugeArcDemo') }}

## Text configuration

`text` replaces the value in the middle: a string, or a function of `{ value, valueMin, valueMax }`.

{{ NgDocActions.demo('GaugeTextDemo') }}

## Arc design

The parts have the classes `MuiGauge-valueArc`, `MuiGauge-referenceArc` and `MuiGauge-valueText`; target them from `sx`. `sx` also takes a function of the theme.

{{ NgDocActions.demo('GaugeDesignDemo') }}

## Adding elements

`mui-gauge-container` draws nothing by itself: place `mui-gauge-reference-arc`, `mui-gauge-value-arc` and `mui-gauge-value-text` in it, in the order they should be painted. The parts are SVG, so the container collects them and renders them inside its own SVG; add and remove them with `@if` like any element. Custom pointers built on MUI's React hooks have no Angular counterpart yet.

{{ NgDocActions.demo('GaugeContainerDemo') }}

## Accessibility

The gauge has the `meter` role with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`. Name it with `aria-label` or `aria-labelledby`, and set `aria-valuetext` when a percentage is not the right reading. In `@mui/x-charts` 9.19 the SVG that carries the role is also marked `aria-hidden`, so screen readers may skip it: repeat the value in text next to the gauge when it matters.

{{ NgDocActions.demo('GaugeAccessibilityDemo') }}
