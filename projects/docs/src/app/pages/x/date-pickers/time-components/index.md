`mui-time-picker` is a text field with a clock. The same family as the date pickers: `mui-desktop-time-picker` and `mui-mobile-time-picker` force one variant, `mui-static-time-picker` sits in the page, and three bare clocks work alone: the analog `mui-time-clock`, the list `mui-digital-clock` and the columns `mui-multi-section-digital-clock`. All of them are imported from `ngx-mui-material/x-date-pickers` and need `withDatePickers()`.

MUI documentation: <https://mui.com/x/react-date-pickers/time-picker/>.

## Basic

`[(value)]` holds the time as an object of your date library. Only its time part is edited: the date part stays as it was.

{{ NgDocActions.demo('TimeComponentsBasicDemo') }}

## Desktop and mobile

`mui-time-picker` picks the variant by the pointer of the device. The desktop picker opens columns in a popover, the mobile one an analog clock in a dialog.

{{ NgDocActions.demo('TimeComponentsResponsiveDemo') }}

## Static picker

No field and no popover: the clock with its toolbar, placed in the page.

{{ NgDocActions.demo('TimeComponentsStaticDemo') }}

## Clocks

The three clocks share one value here. The analog clock needs a pointer or the arrow keys, the other two list the times.

{{ NgDocActions.demo('TimeComponentsClocksDemo') }}

## Views and steps

`views` chooses the parts the user picks (hours, minutes, seconds, meridiem), `ampm` switches between 12 and 24 hours, and `minutesStep` and `timeSteps` set the granularity. Match `format` to the views.

{{ NgDocActions.demo('TimeComponentsViewsDemo') }}

## Validation

`minTime`, `maxTime`, `shouldDisableTime` and `disablePast` limit the choice. The `(errored)` output reports the reason (`minTime`, `maxTime`, `invalidDate` …) or `null`. In a form the same reason becomes an error of the control, see [Date picker validation](/integration/date-pickers-validation).

{{ NgDocActions.demo('TimeComponentsValidationDemo') }}

## Outputs

`(accept)` fires when the user commits a value, `(opened)` and `(closed)` follow the popover, and `[(view)]` is the current view. The static picker and the clocks have no popover: their touched state follows `focusout`.
