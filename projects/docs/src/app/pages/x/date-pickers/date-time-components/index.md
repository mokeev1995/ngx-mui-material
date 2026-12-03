`mui-date-time-picker` combines the calendar and the clock in one field. Its siblings are `mui-desktop-date-time-picker`, `mui-mobile-date-time-picker` and the page-embedded `mui-static-date-time-picker`. Import them from `ngx-mui-material/x-date-pickers`.

MUI documentation: <https://mui.com/x/react-date-pickers/date-time-picker/>.

## Basic

The user picks the day first, then the time; typing into the field works as well.

{{ NgDocActions.demo('DateTimeComponentsBasicDemo') }}

## Desktop and mobile

The desktop picker shows the calendar and the time columns side by side in a popover; the mobile one walks through the views in a dialog. `mui-date-time-picker` chooses by the device's pointer.

{{ NgDocActions.demo('DateTimeComponentsResponsiveDemo') }}

## Static picker

{{ NgDocActions.demo('DateTimeComponentsStaticDemo') }}

## Validation

`minDateTime` and `maxDateTime` limit the whole moment; the date and time limits of the single pickers (`minDate`, `minTime`, …) work here too. `(errored)` reports the reason, and in a form it becomes an error of the control, see [Date picker validation](/integration/date-pickers-validation).

{{ NgDocActions.demo('DateTimeComponentsValidationDemo') }}
