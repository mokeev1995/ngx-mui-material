import {
  createContext,
  createElement,
  useContext,
  type ComponentType,
  type ReactNode,
} from 'react';
import Radio, { type RadioProps } from '@mui/material/Radio';
import RadioGroup, { type RadioGroupProps } from '@mui/material/RadioGroup';
import type { MuiDomAttributeProps, MuiFieldState } from 'ngx-mui-material';
import { splitInputAttributes } from './text-input';

/** What {@link toggleFieldProps} reads from the control's own inputs. */
export interface ToggleOwnProps {
  /** The `slotProps` input. */
  readonly slotProps: object | undefined;
  /** The `readOnly` input. */
  readonly readOnly: boolean | undefined;
  /** The `name` input, `''` when unset. */
  readonly name: string;
}

/**
 * Adds attributes to the `input` slot of `slotProps`, under the ones the user set there. The slot may
 * be an object or a function of the owner state.
 *
 * @param slotProps - the user's `slotProps`.
 * @param attributes - attributes for the native `<input>`.
 * @returns new `slotProps`.
 */
export function withInputSlot<S extends object>(
  slotProps: S | undefined,
  attributes: Record<string, unknown>,
): S {
  const input = (slotProps as { input?: unknown } | undefined)?.input;
  return {
    ...slotProps,
    input:
      typeof input === 'function'
        ? (state: unknown) => ({ ...attributes, ...(input(state) as object) })
        : { ...attributes, ...(input as object | undefined) },
  } as S;
}

/**
 * The props of a `Checkbox`, `Switch` or `Radio` that come from the form state and the host's DOM
 * attributes: `id` stays a prop (MUI puts it on the native `<input>`), `aria-*`, `title` and
 * `tabindex` go to `slotProps.input`, so assistive technology reads the real control.
 *
 * @param field - the control's {@link MuiFieldState}, `undefined` for a `Radio`.
 * @param attributes - what `MuiDomAttributes` collected.
 * @param own - the control's own `slotProps`, `readOnly` and `name` inputs.
 * @returns props to merge over the control's inputs.
 */
export function toggleFieldProps(
  field: Pick<MuiFieldState, 'disabled' | 'required' | 'readonly'> | undefined,
  attributes: MuiDomAttributeProps,
  own: ToggleOwnProps,
): Record<string, unknown> {
  const { id, native } = splitInputAttributes(attributes);
  return {
    id,
    name: own.name || undefined,
    // `undefined`, not `false`: MUI then takes the state of a surrounding `FormControl`.
    disabled: field?.disabled() || undefined,
    required: field?.required() || undefined,
    readOnly: field?.readonly() || own.readOnly || undefined,
    slotProps: withInputSlot(own.slotProps, native),
  };
}

/** Whether the radios of the enclosing {@link RadioGroupWithDisabled} are disabled. */
const RadioGroupDisabled = createContext<boolean | undefined>(undefined);

/** Props of {@link RadioGroupWithDisabled}. */
export type RadioGroupWithDisabledProps = RadioGroupProps & { disabled?: boolean };

/**
 * `RadioGroup` with a `disabled` prop (MUI has none: it takes it from a `FormControl`): the radios
 * inside are disabled, as long as they do not set `disabled` themselves. @internal
 */
export function RadioGroupWithDisabled({
  disabled,
  ...rest
}: RadioGroupWithDisabledProps): ReactNode {
  return createElement(
    RadioGroupDisabled.Provider,
    { value: disabled },
    createElement(RadioGroup, rest),
  );
}

/** `Radio` that is disabled with its {@link RadioGroupWithDisabled}. @internal */
export const RadioInGroup: ComponentType<RadioProps> = function RadioInGroup({
  disabled,
  ...rest
}: RadioProps): ReactNode {
  const groupDisabled = useContext(RadioGroupDisabled);
  return createElement(Radio, { ...rest, disabled: disabled ?? groupDisabled });
};
