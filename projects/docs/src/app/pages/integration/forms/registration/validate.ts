import { Directive, effect, input } from '@angular/core';
import {
  type AbstractControl,
  type AsyncValidator,
  type AsyncValidatorFn,
  NG_ASYNC_VALIDATORS,
  NG_VALIDATORS,
  type ValidationErrors,
  type Validator,
  type ValidatorFn,
} from '@angular/forms';

/**
 * Template-driven forms take their validators from directives. This one turns a validator
 * function (`[docsValidate]`) into such a directive, so a rule like "the passwords match" needs
 * no directive of its own.
 */
@Directive({
  selector: '[docsValidate]',
  providers: [{ provide: NG_VALIDATORS, useExisting: Validate, multi: true }],
})
export class Validate implements Validator {
  readonly docsValidate = input.required<ValidatorFn>();

  private onChange: (() => void) | undefined;

  constructor() {
    // A new function means a new answer: ask the control to validate again.
    effect(() => {
      this.docsValidate();
      this.onChange?.();
    });
  }

  validate(control: AbstractControl): ValidationErrors | null {
    return this.docsValidate()(control);
  }

  registerOnValidatorChange(fn: () => void): void {
    this.onChange = fn;
  }
}

/** The same for an asynchronous validator function (`[docsValidateAsync]`). */
@Directive({
  selector: '[docsValidateAsync]',
  providers: [{ provide: NG_ASYNC_VALIDATORS, useExisting: ValidateAsync, multi: true }],
})
export class ValidateAsync implements AsyncValidator {
  readonly docsValidateAsync = input.required<AsyncValidatorFn>();

  validate(control: AbstractControl) {
    return this.docsValidateAsync()(control);
  }
}
