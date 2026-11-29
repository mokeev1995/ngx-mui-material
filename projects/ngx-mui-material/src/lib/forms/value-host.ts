import {
  InjectionToken,
  forwardRef,
  type ModelSignal,
  type OutputRef,
  type Provider,
  type Type,
} from '@angular/core';

/**
 * What {@link MuiFormControlBinding} needs from a form control: the Signal Forms contract fields
 * that hold the value (`value`, or `checked` for checkboxes) and report touching (`touch`).
 */
export interface MuiValueHost {
  /** The value of a `FormValueControl`. */
  readonly value?: ModelSignal<unknown>;
  /** The value of a `FormCheckboxControl`. */
  readonly checked?: ModelSignal<boolean>;
  /** Emits when the user leaves the control. */
  readonly touch?: OutputRef<void>;
}

/** The form control of the current element, provided by {@link provideMuiValueHost}. */
export const MUI_VALUE_HOST = new InjectionToken<MuiValueHost>('MUI_VALUE_HOST');

/**
 * Registers the control component as the value host of its element, for {@link MuiFormControlBinding}.
 * Put it in the component's `providers`.
 *
 * @param type - a function returning the component class (it is not defined yet where the
 *   decorator runs). It must have a `value` or `checked` `model()`.
 * @returns the provider.
 *
 * @example
 * ```ts
 * @Component({
 *   selector: 'mui-switch',
 *   hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
 *   providers: [provideMuiValueHost(() => MuiSwitch)],
 *   …
 * })
 * ```
 */
export function provideMuiValueHost(type: () => Type<object>): Provider {
  return { provide: MUI_VALUE_HOST, useExisting: forwardRef(type) };
}
