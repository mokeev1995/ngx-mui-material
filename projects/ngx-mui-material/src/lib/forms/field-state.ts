import { computed, inject, type Signal } from '@angular/core';
import type { ValidationError } from '@angular/forms/signals';
import type { ReactNode } from 'react';
import { formatMuiError, injectMuiFormErrors, showsMuiError } from './form-errors';
import { MuiFormControlBinding } from './mui-form-control-binding';

/**
 * Inputs of a form control that {@link injectMuiFieldState} reads. All optional: the Signal Forms
 * contract fields (set by `[formField]`) and the explicit MUI `error` / `helperText` inputs.
 */
export interface MuiFieldHost {
  readonly disabled?: Signal<boolean>;
  readonly readonly?: Signal<boolean>;
  readonly required?: Signal<boolean>;
  readonly touched?: Signal<boolean>;
  readonly dirty?: Signal<boolean>;
  readonly invalid?: Signal<boolean>;
  readonly pending?: Signal<boolean>;
  readonly errors?: Signal<readonly ValidationError.WithOptionalFieldTree[]>;
  /** Explicit MUI `error`: wins over the automatic one when set. */
  readonly error?: Signal<boolean | undefined>;
  /** Explicit MUI `helperText`: wins over the error message when set. */
  readonly helperText?: Signal<ReactNode>;
}

/** Display state of a form control, merged from its inputs, Signal Forms and Angular forms. */
export interface MuiFieldState {
  readonly disabled: Signal<boolean>;
  readonly readonly: Signal<boolean>;
  readonly required: Signal<boolean>;
  readonly pending: Signal<boolean>;
  /** Accessible name of the `pending` indicator (`withMuiFormErrors({ pendingLabel })`). */
  readonly pendingLabel: Signal<string>;
  /** Whether to show the control as invalid now (per `withMuiFormErrors({ showWhen })`). */
  readonly error: Signal<boolean>;
  /** The first error message, while the control shows an error. */
  readonly message: Signal<string | undefined>;
  /** What to pass as MUI `helperText`: the explicit one, else the shown error message. */
  readonly helperText: Signal<ReactNode>;
}

/**
 * Computes how a form control displays its form state: disabled, read-only, required, pending and
 * the validation error with its message. Sources, merged: the control's own inputs, the Signal
 * Forms inputs set by `[formField]`, and the Reactive / template-driven control seen by
 * {@link MuiFormControlBinding}. Call it in a field initializer of a control that has the binding
 * as a host directive.
 *
 * @param host - the control component (`this`).
 * @returns the display state, as signals.
 *
 * @example
 * ```ts
 * private readonly field = injectMuiFieldState(this);
 * readonly react = injectReactComponent(TextField, {
 *   props: () => ({ error: this.field.error(), helperText: this.field.helperText() }),
 * });
 * ```
 */
export function injectMuiFieldState(host: MuiFieldHost): MuiFieldState {
  const binding = inject(MuiFormControlBinding, { self: true, optional: true });
  const config = injectMuiFormErrors();
  const status = computed(() => binding?.status() ?? null);

  const signalErrors = computed(() => host.errors?.() ?? []);
  const invalid = computed(
    () => status()?.invalid ?? (host.invalid?.() || signalErrors().length > 0),
  );
  const shown = computed(() => {
    const reactive = status();
    const state = reactive
      ? { touched: reactive.touched, dirty: reactive.dirty, submitted: reactive.submitted }
      : // Signal Forms mark every field touched on submit.
        { touched: !!host.touched?.(), dirty: !!host.dirty?.(), submitted: !!host.touched?.() };
    return invalid() && showsMuiError(config().showWhen, state);
  });

  const error = computed(() => host.error?.() ?? shown());
  const message = computed(() => {
    if (!error()) return undefined;
    const reactiveErrors = status()?.errors;
    if (reactiveErrors) {
      const [key, error] = Object.entries(reactiveErrors)[0] ?? [];
      return key === undefined ? undefined : (formatMuiError(config(), key, error) ?? key);
    }
    const first = signalErrors()[0];
    return first
      ? (first.message ?? formatMuiError(config(), first.kind, first) ?? first.kind)
      : undefined;
  });

  return {
    disabled: computed(() => !!host.disabled?.() || !!binding?.formDisabled()),
    readonly: computed(() => !!host.readonly?.()),
    required: computed(() => !!host.required?.() || !!status()?.required),
    pending: computed(() => !!host.pending?.() || !!status()?.pending),
    pendingLabel: computed(() => config().pendingLabel),
    error,
    message,
    helperText: computed(() => host.helperText?.() ?? message()),
  };
}
