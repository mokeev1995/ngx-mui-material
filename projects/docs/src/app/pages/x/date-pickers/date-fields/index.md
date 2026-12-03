`mui-date-field` is the editable date text of the pickers without the calendar: the user types or steps through the sections (day, month, year) with the keyboard. The time and date-time fields arrive with the time pickers.

MUI documentation: <https://mui.com/x/react-date-pickers/fields/>.

## Basic

{{ NgDocActions.demo('DateFieldsBasicDemo') }}

## Format

`format` sets the order and the separators of the sections, `formatDensity` the spacing around them. The default format comes from the adapter's locale.

{{ NgDocActions.demo('DateFieldsFormatDemo') }}

## Forms

The field is a form control like the pickers: required, disabled and error states follow the form.

{{ NgDocActions.demo('DateFieldsFormsDemo') }}
