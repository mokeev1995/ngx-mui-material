Every control of this library, starting with `mui-text-field`, is a form control. It works with Signal Forms, Reactive Forms and template-driven forms, or with a plain `[(value)]`, and it needs no extra attribute on the element: no value accessor, no wrapper directive. Validation errors, `required`, `disabled`, `readonly`, the touched state and the pending state show up on their own.

Text fields, checkboxes, selects, pickers and the rest follow the same rules. The sections below go from the basics to a complete registration form with every control.

## 1. A value without forms

`[(value)]` is a two-way binding to a signal. Without a form directive the control keeps no state of its own.

{{ NgDocActions.demo('FormsPlainDemo') }}

## 2. Signal Forms

Put the field in a model with `form()`, describe the rules in a schema, and bind `[formField]`. A Signal Forms error carries its own `message` when you give one; otherwise the text comes from the messages in section 5. `submit()` marks every field touched, so the errors of untouched fields appear.

{{ NgDocActions.demo('FormsSignalFormsDemo') }}

## 3. Reactive Forms

`formControlName` and `[formControl]` work as on any input. The control reads the validators of its `FormControl`, so a `Validators.required` also adds the asterisk to the label.

{{ NgDocActions.demo('FormsReactiveDemo') }}

## 4. Template-driven forms

`[(ngModel)]` with a `name`. The validators come from the usual attributes: `[required]="true"`, `minlength`.

{{ NgDocActions.demo('FormsTemplateDrivenDemo') }}

## 5. Error messages

Reactive and template-driven errors are keys (`required`, `minlength`, your own `taken`), so the library maps them to text. English messages for the built-in validators are the default. Replace or translate them with the `withMuiFormErrors` feature of `provideMui()`; a message is a string or a function of the error's parameters.

```ts
provideMui(
  withMuiFormErrors({
    messages: {
      required: 'Обязательное поле',
      minlength: (error) => `Минимум ${error['requiredLength']} символов`,
      taken: 'Эта почта уже занята',
    },
  }),
);
```

This documentation uses the feature for its demos, in English or in Russian by build. The control shows the first error of the field as the helper text; an explicit `helperText` or `error` on the field wins.

{{ NgDocActions.demo('FormsMessagesDemo') }}

## 6. When to show errors

By default an invalid field shows its error once the user has left it (`touched`). `showWhen` changes that: `'touched'`, `'dirty'`, `'submitted'`, or a function of `{ touched, dirty, submitted }`, like Angular Material's error state matcher. The demo switches the rule of this documentation app, which is a function that reads a signal.

```ts
withMuiFormErrors({ showWhen: 'dirty' });
withMuiFormErrors({ showWhen: ({ touched, submitted }) => touched || submitted });
```

{{ NgDocActions.demo('FormsShowWhenDemo') }}

`pendingLabel` is the accessible name of the progress indicator that a field shows while an asynchronous validator runs (`'Validating'` by default): `withMuiFormErrors({ pendingLabel: 'Checking…' })`.

## 7. Disabled and read-only

A form disables a control (`control.disable()`, a `disabled()` rule), and the control follows. In Signal Forms a `readonly()` rule makes the text readable and selectable but not editable.

{{ NgDocActions.demo('FormsDisabledReadonlyDemo') }}

## 8. Asynchronous validation

A rule that needs the server (is this email free?) runs after the synchronous rules pass, and the field shows a pending state meanwhile. Signal Forms: `validateAsync()` with a `resource()`; Reactive Forms: an `AsyncValidatorFn`; template-driven: an async validator directive (the demo uses a small `docsValidateAsync` one that takes a function). Wait a moment before asking, so typing does not send a request per key. Type `taken@example.com` in the registration form below to see the `taken` error.

## 9. Fields that depend on each other

"The confirmation equals the password" reads two fields. In Signal Forms a `validate()` rule reads the other field with `valueOf(path.password)`; in Reactive Forms the confirmation's validator reads its `parent`, and the password asks the confirmation to validate again when it changes; in template-driven forms the same, with `updateValueAndValidity()` in `(ngModelChange)`.

```ts
validate(path.confirm, ({ value, valueOf }) =>
  value() === '' || valueOf(path.password) === value() ? undefined : { kind: 'mismatch' },
);
```

## 10. Dynamic fields

The phone list of the registration form grows and shrinks: a `string[]` in the Signal Forms model (`applyEach()` gives every item the same rules), a `FormArray` in Reactive Forms, an array with `ngModel` per index in template-driven forms. Add and remove buttons only change the array.

## 11. Server errors

After the server answers, put its complaints on the fields it names. In Signal Forms, return them from the `submit()` action with `fieldTree` and a `kind`; in Reactive and template-driven forms keep them in a signal that a validator reads, so they stay until the user edits that field. Pick "server error" in the panel of the registration form to see the email and city errors and the summary above the form.

## 12. Submit states

While the request runs the form is disabled, the button shows `loading` and a progress bar appears above. The outcome is one of: success (a snackbar, the sent data and "Register another"), a server validation error, a network error with Retry that keeps the data. Reset returns an empty form.

## 13. Focus the first invalid field

A submit of an invalid form marks every field touched, lists the problems in an error summary whose links focus the fields, and focuses the first one. Signal Forms: `focusBoundControl()` of the field; for the other two the demo uses a small `focusFirstInvalid()` helper that finds the first control with `aria-invalid="true"`.

## 14. Your own control

A control does not have to be a MUI wrapper. The Transfer List below is a plain component: the `MuiFormControlBinding` host directive, `provideMuiValueHost(() => TransferList)`, a `value` model, and the Signal Forms inputs (`disabled`, `readonly`, `touched`, …) with `injectMuiFieldState(this)` to read them. Then it works with `formControl`, `ngModel` and `[formField]` like the rest.

{{ NgDocActions.demo('FormsCustomControlDemo') }}

## The registration form

Every control of the library in one form, built three times: Signal Forms, Reactive Forms and template-driven. The panel switches the implementation, the field `variant` and `size`, when errors show, and what the fake server answers. The server only waits 1.2 seconds; nothing leaves your browser.

{{ NgDocActions.demo('FormsRegistrationDemo') }}

## Accessibility

An invalid field shows its message as helper text and sets `aria-invalid`, so assistive technology reads the error with the field. Do not rely on the red color alone, and show errors after the user has had a chance to type (the default).

## Pitfalls

- With `[formField]` do not also bind `value`: the field owns it.
- A bare attribute `required` on `mui-text-field` is a type error; bind `[required]="true"`.
- Typing is synchronous: the form value is current before the next key press, so `(ngModelChange)` handlers see every character.
