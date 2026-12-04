A number field lets the user type a number or change it with step buttons, arrow keys and the mouse wheel. Material UI has no `NumberField` component: its page styles Base UI's number field with the Material UI theme, and `mui-number-field` does the same (ADR 0012). It needs the optional peer `@base-ui/react`. Import it from `ngx-mui-material/number-field`. The value is a `number`, or `null` for an empty field, with `[(value)]`, `formControlName`, `ngModel` or `[formField]`.

MUI documentation: <https://mui.com/material-ui/react-number-field/>.

## Basic

`label` and `helperText` work as on a text field. The value is `null` while the field is empty.

{{ NgDocActions.demo('NumberFieldBasicDemo') }}

## Sizes

`size` is `medium` (the default) or `small`.

{{ NgDocActions.demo('NumberFieldSizesDemo') }}

## Limits and step

`min` and `max` clamp what the buttons and keys do and, when the field is left, what was typed. `step` is the amount of one press; Shift uses `largeStep`, Alt uses `smallStep`. `snapOnStep` rounds to multiples of the step.

{{ NgDocActions.demo('NumberFieldLimitsDemo') }}

## Format and locale

`format` takes `Intl.NumberFormat` options (currency, percent, fraction digits) and `locale` the language of the shown text. The model stays a plain number.

{{ NgDocActions.demo('NumberFieldFormatDemo') }}

## In a form

Validators of the form (`required`, `min`, `max`) work as for any control; the error is shown after the field is touched, with the message from `withMuiFormErrors()`. Set `incrementLabel` and `decrementLabel` to translate the button labels.

{{ NgDocActions.demo('NumberFieldFormDemo') }}
