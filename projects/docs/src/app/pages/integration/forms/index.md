Every control of this library, starting with `mui-text-field`, is a form control. It works with Signal Forms, Reactive Forms and template-driven forms, or with a plain `[(value)]`, and it needs no extra attribute on the element: no value accessor, no wrapper directive. Validation errors, `required`, `disabled`, `readonly`, the touched state and the pending state show up on their own.

This guide covers text fields. Checkboxes, selects, pickers and the rest follow the same rules and join the page as they arrive; the full registration form with every control comes with the last stage.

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

## 7. Disabled and read-only

A form disables a control (`control.disable()`, a `disabled()` rule), and the control follows. In Signal Forms a `readonly()` rule makes the text readable and selectable but not editable.

{{ NgDocActions.demo('FormsDisabledReadonlyDemo') }}

## Accessibility

An invalid field shows its message as helper text and sets `aria-invalid`, so assistive technology reads the error with the field. Do not rely on the red color alone, and show errors after the user has had a chance to type (the default).

## Pitfalls

- With `[formField]` do not also bind `value`: the field owns it.
- A bare attribute `required` on `mui-text-field` is a type error; bind `[required]="true"`.
- Typing is synchronous: the form value is current before the next key press, so `(ngModelChange)` handlers see every character.
