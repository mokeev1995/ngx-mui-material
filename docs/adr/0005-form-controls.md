# 0005 — Form controls: a host directive in the control, Signal Forms contract

**Status:** Accepted · 2026-11-28 · Spike S4 · requested by the user

## Context

The user wants controls to carry everything forms need, so templates contain only `formControlName`, `[formControl]`, `ngModel` or `[formField]`. `ReactValueAccessor` from `ngx-react-interop/forms` cannot be a host directive of a control: its options are an input (a host cannot set its host directive's inputs) and it always contributes `value`, overriding `[(value)]` without a form.

## Findings (S4, Angular 22.3)

- Signal Forms contract (`@angular/forms/signals`): `FormValueControl<T>` = `value: ModelSignal<T>` + optional `FormUiControl` inputs `errors`, `disabled`, `disabledReasons`, `readonly`, `hidden`, `invalid`, `pending`, **`touched` (input)**, `dirty`, `name`, `required`, `min`, `max`, `minLength`, `maxLength`, `pattern`, output **`touch`**, methods `focus()`, `reset()`. `FormCheckboxControl` uses `checked: ModelSignal<boolean>`.
- `[formField]` provides its own `NgControl` (`InteropNgControl`, **not** an `NgControl` subclass). If a value accessor is present, `FormField` takes the CVA path and ignores `FormValueControl` (no errors, required, …).
- A host directive cannot inject its host component in the constructor (NG0200 cycle, the directive is created first); a lazy `Injector.get` works.
- Angular calls `registerOnChange(noop)` again while destroying a control: subscribing there twice throws NG0911.
- `FormControlName.control` is not set yet during `registerOnChange`; it is after a microtask.
- With the measures below all four scenarios pass: `[(value)]` without forms (not overridden), `formControlName` (write, read, `disable()`, touched + error), `ngModel`, `[formField]` (FormValueControl path, error `message` after touch).

## Decision

- A control declares `hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding]`, `providers: [provideMuiValueHost(() => Cmp)]`, implements `FormValueControl<T>` / `FormCheckboxControl` (with `touched` input and `touch` output) and merges `injectMuiFieldState(this)` into its props.
- `MuiFormControlBinding` (public, usable for custom controls):
  - `inject(NgControl, { self: true, optional: true })`; sets `valueAccessor = this` **only if `instanceof NgControl`** (Reactive / template-driven), never for `[formField]`;
  - reads the host lazily through `MUI_VALUE_HOST`;
  - `writeValue` sets the model under a `writing` flag; changes of the model call `onChange` (one subscription for the lifetime); `touch` calls `onTouched`; `setDisabledState` → `formDisabled` signal;
  - control status (`invalid`, `touched`, `dirty`, `pending`, `errors`, `required`) as signals from `control.events`, connected when the control exists (microtask after registration).
- `injectMuiFieldState` merges explicit inputs, Signal Forms inputs and the binding's status into `error`, `helperText`, `disabled`, `required`, `readOnly`, `aria-*`; messages for Reactive errors come from `withMuiFormErrors`, `showWhen` decides when errors show.
- Option B (rework `ReactValueAccessor` in interop 1.1) is not needed.

## Consequences

- No extra attributes in user templates; the same control works with all three form APIs.
- `describeFormControlContract` tests every control in all of them.
