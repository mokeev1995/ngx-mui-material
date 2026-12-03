A picker validates what the user types or picks: a date before `minDate`, a day rejected by `shouldDisableDate`, text that is not a date. MUI reports the reason through `(errored)`: `minDate`, `maxDate`, `invalidDate`, `shouldDisableDate`, `disablePast`, `minTime` and so on, or `null` when the value is fine.

MUI documentation: <https://mui.com/x/react-date-pickers/validation/>.

## The reason is an error of the control

In a form the reason also becomes an error of the control, next to the errors of your validators. With Reactive Forms and `ngModel` it is a key of `control.errors` (`{ minDate: … }`); with Signal Forms it is an error with that `kind`. The control is invalid while the reason lasts and valid again when the user fixes the value, so submit buttons and form-level checks need no extra code.

{{ NgDocActions.demo('DatePickersValidationFormDemo') }}

## Messages

The error is shown like every other: after the control is touched, with the message configured by `withMuiFormErrors({ messages })`. English messages for the keys above ship by default; give your own (or translated) ones under the same keys. Keys of Signal Forms errors are also matched in lower case.

{% raw %}
```ts
provideMui(
  withMuiFormErrors({
    messages: { minDate: 'Pick a later date', maxDate: 'Pick an earlier date' },
  }),
);
```
{% endraw %}

## For your own controls

`injectMuiParseErrors(errors)` from `ngx-mui-material` does the same for a control you write: give it a signal with the errors the control finds in its own input. It works for Reactive Forms, `ngModel` and Signal Forms, and does nothing without a form.
