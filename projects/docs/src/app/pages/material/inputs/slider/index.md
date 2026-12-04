Sliders let users pick a number or a range by moving a thumb. `mui-slider` renders the Material UI `Slider` as a form control: `[(value)]` holds a number (or an array for a range), and `formControlName`, `ngModel` or `[formField]` bind it to a form. Its `(changeCommitted)` fires when the user lets go.

MUI documentation: <https://mui.com/material-ui/react-slider/>.

## Continuous sliders

`[(value)]` is the number the thumb is at. `min`, `max` and `step` default to 0, 100 and 1. Always give the slider an `aria-label` (or `aria-labelledby`): it goes to the native range input.

{{ NgDocActions.demo('SliderContinuousDemo') }}

## Sizes

`size` is `medium` (the default) or `small`.

{{ NgDocActions.demo('SliderSizesDemo') }}

## Discrete sliders

`step` snaps the thumb, `marks` shows the steps as ticks and `valueLabelDisplay="auto"` shows the value over the thumb while it is used.

{{ NgDocActions.demo('SliderDiscreteDemo') }}

## Custom marks

`marks` also takes an array of `{ value, label }`. With `step` set to `null` the thumb can only stop at the marks.

{{ NgDocActions.demo('SliderCustomMarksDemo') }}

## Range slider

An array as the value makes a range slider with several thumbs. `disableSwap` keeps the thumbs from passing one another.

{{ NgDocActions.demo('SliderRangeDemo') }}

## Vertical

`orientation="vertical"` turns the slider; give its container a height.

{{ NgDocActions.demo('SliderVerticalDemo') }}

## Track and color

`track` is `normal`, `inverted` or `false`; `color` takes a theme color.

{{ NgDocActions.demo('SliderTrackDemo') }}

## Label always visible

`valueLabelDisplay="on"` keeps the value label visible.

{{ NgDocActions.demo('SliderLabelAlwaysDemo') }}

## With an input field

A slider and a field that write to the same signal. Both clamp the value to the range of the slider.

{{ NgDocActions.demo('SliderInputFieldDemo') }}

## Minimum distance

A range slider whose thumbs cannot come closer than a given distance. The `value` model takes a new value at once, so the handler sets the corrected one back.

{{ NgDocActions.demo('SliderMinimumDistanceDemo') }}

## Non-linear scale

`scale` maps the position of the thumb to the value, `valueLabelFormat` formats it for the label.

{{ NgDocActions.demo('SliderNonLinearScaleDemo') }}

## In forms

`mui-slider` is a form control: `[formField]`, `formControlName` or `ngModel`. It is touched when it loses focus. This demo uses Signal Forms with a `min` rule.

{{ NgDocActions.demo('SliderFormsDemo') }}
