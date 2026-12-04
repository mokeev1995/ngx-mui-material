import { InjectionToken, Injector, inject, runInInjectionContext } from '@angular/core';
import { MUI_FEATURE_ORDER, ɵmuiFeature, type MuiFeature } from '../providers/mui-feature';

/** A validation error message: text, or a function of the error's parameters. */
export type MuiErrorMessage = string | ((error: Readonly<Record<string, unknown>>) => string);

/** The state that decides whether an invalid control shows its error. */
export interface MuiErrorState {
  /** The user has left the control. */
  readonly touched: boolean;
  /** The user has changed the value. */
  readonly dirty: boolean;
  /** The surrounding `<form>` (Reactive or template-driven) has been submitted. */
  readonly submitted: boolean;
}

/** When invalid controls show their error. */
export type MuiShowErrorsWhen =
  'touched' | 'dirty' | 'submitted' | ((state: MuiErrorState) => boolean);

/** Configuration of {@link withMuiFormErrors}. */
export interface MuiFormErrorsConfig {
  /**
   * Messages by error key: Reactive Forms keys (`required`, `minlength`, `email`, custom keys) and
   * Signal Forms kinds (compared in lower case: `minLength` → `minlength`). Signal Forms errors that
   * carry their own `message` keep it.
   */
  readonly messages?: Readonly<Record<string, MuiErrorMessage>>;
  /** When to show errors. Default `'touched'`. */
  readonly showWhen?: MuiShowErrorsWhen;
  /** Accessible name of the progress indicator shown while an async validator runs. Default `'Validating'`. */
  readonly pendingLabel?: string;
}

/** Resolved configuration. @internal */
export interface MuiFormErrors {
  readonly messages: Readonly<Record<string, MuiErrorMessage>>;
  readonly showWhen: MuiShowErrorsWhen;
  readonly pendingLabel: string;
}

const length = (error: Readonly<Record<string, unknown>>, ...keys: string[]) =>
  String(keys.map((key) => error[key]).find((value) => value !== undefined) ?? '');

/** English messages for the built-in validators of Angular forms. */
export const MUI_DEFAULT_ERROR_MESSAGES: Readonly<Record<string, MuiErrorMessage>> = {
  required: 'This field is required',
  email: 'Enter a valid email address',
  minlength: (error) => `Enter at least ${length(error, 'requiredLength', 'minLength')} characters`,
  maxlength: (error) => `Enter at most ${length(error, 'requiredLength', 'maxLength')} characters`,
  min: (error) => `Enter a value of at least ${length(error, 'min')}`,
  max: (error) => `Enter a value of at most ${length(error, 'max')}`,
  pattern: 'Enter a value in the expected format',
  // Errors of the date and time pickers (`injectMuiParseErrors`).
  invalidDate: 'Enter a valid date',
  minDate: 'The date is too early',
  maxDate: 'The date is too late',
  minTime: 'The time is too early',
  maxTime: 'The time is too late',
  disablePast: 'Past dates are not available',
  disableFuture: 'Future dates are not available',
  shouldDisableDate: 'This date is not available',
  shouldDisableMonth: 'This month is not available',
  shouldDisableYear: 'This year is not available',
  shouldDisableTime: 'This time is not available',
};

/** Form error configuration. @internal */
const MUI_FORM_ERRORS = new InjectionToken<() => MuiFormErrors>('MUI_FORM_ERRORS', {
  factory: () => () => ({
    messages: MUI_DEFAULT_ERROR_MESSAGES,
    showWhen: 'touched',
    pendingLabel: 'Validating',
  }),
});

const resolve = (config: MuiFormErrorsConfig): MuiFormErrors => ({
  messages: { ...MUI_DEFAULT_ERROR_MESSAGES, ...config.messages },
  showWhen: config.showWhen ?? 'touched',
  pendingLabel: config.pendingLabel ?? 'Validating',
});

/**
 * Configures how form controls display validation errors: messages for error keys (merged over the
 * English defaults) and when errors appear. Messages can be translated: pass functions or build the
 * record from your i18n.
 *
 * @param config - messages and `showWhen`; or a function returning them, run in an injection context
 * every time a control needs its message. Read signals of your i18n service in it (or in a message
 * function) and the messages of mounted controls follow a change of language at once.
 * @returns a feature for `provideMui()` / `provideMuiScope()`.
 *
 * @example
 * ```ts
 * provideMui(
 *   withMuiFormErrors({
 *     messages: { required: 'Обязательное поле', minlength: (e) => `Минимум ${e['requiredLength']}` },
 *     showWhen: 'submitted',
 *   }),
 * );
 * ```
 */
export function withMuiFormErrors(
  config: MuiFormErrorsConfig | (() => MuiFormErrorsConfig) = {},
): MuiFeature {
  return ɵmuiFeature(
    'form-errors',
    MUI_FEATURE_ORDER.forms,
    [],
    [
      {
        provide: MUI_FORM_ERRORS,
        useFactory: (): (() => MuiFormErrors) => {
          if (typeof config !== 'function') return () => resolve(config);
          const injector = inject(Injector);
          return () => resolve(runInInjectionContext(injector, config));
        },
      },
    ],
  );
}

/** The configuration of the current injection context; call it inside `computed()` to follow signals. @internal */
export function injectMuiFormErrors(): () => MuiFormErrors {
  return inject(MUI_FORM_ERRORS);
}

/** Text of an error with the given key, or `undefined` when no message is configured. @internal */
export function formatMuiError(
  config: MuiFormErrors,
  key: string,
  error: unknown,
): string | undefined {
  const message = config.messages[key] ?? config.messages[key.toLowerCase()];
  if (message === undefined) return undefined;
  return typeof message === 'string'
    ? message
    : message(
        typeof error === 'object' && error !== null ? (error as Record<string, unknown>) : {},
      );
}

/** Whether an invalid control shows its error in this state. @internal */
export function showsMuiError(showWhen: MuiShowErrorsWhen, state: MuiErrorState): boolean {
  switch (showWhen) {
    case 'touched':
      return state.touched;
    case 'dirty':
      return state.dirty;
    case 'submitted':
      return state.submitted;
    default:
      return showWhen(state);
  }
}
