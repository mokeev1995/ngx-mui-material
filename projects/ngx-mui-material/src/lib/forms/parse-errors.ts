import { inject, type Signal } from '@angular/core';
import { ɵFORM_CONTROL_INTEGRATION as FORM_CONTROL_INTEGRATION } from '@angular/forms';
import { MuiFormControlBinding } from './mui-form-control-binding';

/** An error a control reports about its own input, such as "this date is before `minDate`". */
export interface MuiParseError {
  /** The error key: the key in `control.errors` and the `kind` of a Signal Forms error. */
  readonly kind: string;
}

/**
 * Reports the errors a control finds in what the user typed (a date before `minDate`, an invalid
 * date) to the form that holds it: they become errors of the Reactive Forms control and of the
 * Signal Forms field, next to the errors of the validators. Call it in a field initializer of a
 * form control; without a form it does nothing.
 *
 * For Signal Forms it relies on the integration hook Angular's forms use for `transformedValue()`.
 *
 * @param errors - the current errors; an empty list clears them.
 *
 * @example
 * ```ts
 * private readonly pickerError = signal<string | null>(null);
 * constructor() {
 *   injectMuiParseErrors(computed(() => (this.pickerError() ? [{ kind: this.pickerError()! }] : [])));
 * }
 * ```
 */
export function injectMuiParseErrors(errors: Signal<readonly MuiParseError[]>): void {
  const binding = inject(MuiFormControlBinding, { self: true, optional: true });
  // Reactive and template-driven forms go through the binding; `[formField]` takes the errors from
  // Angular's own integration hook.
  if (binding?.setParseErrors(errors)) return;
  inject(FORM_CONTROL_INTEGRATION, { optional: true })?.setParseErrors(errors);
}
