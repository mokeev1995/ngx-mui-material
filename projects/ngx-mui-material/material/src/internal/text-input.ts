import { createElement, Fragment, type ComponentType, type ReactNode } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import FilledInput from '@mui/material/FilledInput';
import Input from '@mui/material/Input';
import InputAdornment from '@mui/material/InputAdornment';
import InputBase from '@mui/material/InputBase';
import OutlinedInput from '@mui/material/OutlinedInput';
import TextField, { type TextFieldProps } from '@mui/material/TextField';
import type { MuiDomAttributeProps, MuiFieldState } from 'ngx-mui-material';
import { inSelect, withItemsInMenu } from './select-items';

/**
 * The end adornment of a text input: the user's own one and, while the form control is pending
 * (an asynchronous validator is running), a small progress indicator after it.
 *
 * @param adornment - the adornment the user set, if any.
 * @param pending - whether to add the indicator.
 * @param label - the accessible name of the indicator.
 * @returns what to pass as `endAdornment`; `adornment` unchanged when not pending.
 */
function withPendingAdornment(
  adornment: ReactNode,
  pending: boolean,
  label = 'Validating',
): ReactNode {
  if (!pending) return adornment;
  return createElement(
    Fragment,
    null,
    adornment,
    createElement(
      InputAdornment,
      { position: 'end' },
      createElement(CircularProgress, { size: 20, 'aria-label': label }),
    ),
  );
}

/**
 * Splits the DOM attributes of a text input: `id` stays a prop of the field (MUI links its label to
 * it), the rest belongs on the native `<input>`.
 *
 * @param attributes - what `MuiDomAttributes` collected.
 * @returns the `id` and the attributes of the native element, without `undefined` values.
 */
export function splitInputAttributes(attributes: MuiDomAttributeProps): {
  id: string | undefined;
  native: Record<string, unknown>;
} {
  const { id, ...rest } = attributes;
  const native = Object.fromEntries(
    Object.entries(rest).filter(([, value]) => value !== undefined),
  );
  return { id, native };
}

/** Props that a form control adds to a MUI component: the `pending` indicator. */
export type WithPending<P> = P & { pending?: boolean; pendingLabel?: string };

/**
 * The same component with a `pending` prop: while true, a progress indicator follows the
 * component's `endAdornment` (including one that an `<ng-template reactSlot="endAdornment">` set).
 */
function withPendingIndicator<P extends { endAdornment?: ReactNode }>(
  Component: ComponentType<P>,
): ComponentType<WithPending<P>> {
  const WithPendingIndicator = ({ pending, pendingLabel, endAdornment, ...rest }: WithPending<P>) =>
    createElement(Component, {
      ...rest,
      endAdornment: withPendingAdornment(endAdornment, !!pending, pendingLabel),
    } as unknown as P);
  return WithPendingIndicator as ComponentType<WithPending<P>>;
}

/** `InputBase` with a `pending` indicator. @internal */
export const InputBaseWithPending = withPendingIndicator(InputBase);
/** `Input` with a `pending` indicator. @internal */
export const InputWithPending = withPendingIndicator(Input);
/** `FilledInput` with a `pending` indicator. @internal */
export const FilledInputWithPending = withPendingIndicator(FilledInput);
/** `OutlinedInput` with a `pending` indicator. @internal */
export const OutlinedInputWithPending = withPendingIndicator(OutlinedInput);

/** Props of {@link TextFieldWithAdornments}. */
export type TextFieldWithAdornmentsProps = WithPending<TextFieldProps> & {
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
};

/**
 * `TextField` with `startAdornment` and `endAdornment` as props (MUI keeps them in
 * `slotProps.input`), so they can be set by an `<ng-template reactSlot>`, and with the `pending`
 * indicator after the end adornment. @internal
 */
export function TextFieldWithAdornments({
  startAdornment,
  endAdornment,
  pending,
  pendingLabel,
  slotProps,
  ...rest
}: TextFieldWithAdornmentsProps): ReactNode {
  const input = (slotProps?.input ?? {}) as {
    startAdornment?: ReactNode;
    endAdornment?: ReactNode;
  };
  const field = createElement(TextField, {
    ...rest,
    slotProps: {
      ...slotProps,
      input: {
        ...input,
        startAdornment: startAdornment ?? input.startAdornment,
        endAdornment: withPendingAdornment(
          endAdornment ?? input.endAdornment,
          !!pending,
          pendingLabel,
        ),
      },
      // The select slot may also be a function of the owner state: such a slot is left as it is.
      ...(rest.select && typeof slotProps?.select !== 'function'
        ? { select: withItemsInMenu((slotProps?.select ?? {}) as { MenuProps?: unknown }) }
        : {}),
    } as TextFieldProps['slotProps'],
  });
  return rest.select ? inSelect(field) : field;
}

/** What {@link inputFieldProps} reads from the control's own inputs. */
export interface InputOwnProps {
  readonly inputProps: object | undefined;
  readonly readOnly: boolean | undefined;
  /** The explicit `error` input. */
  readonly error: boolean | undefined;
  /** The `name` input, `''` when unset. */
  readonly name: string;
}

/**
 * The props of an `InputBase`-family component (`InputBase`, `Input`, `FilledInput`,
 * `OutlinedInput`) that come from the form state and the host's DOM attributes.
 *
 * @param field - the control's {@link MuiFieldState}.
 * @param attributes - what `MuiDomAttributes` collected.
 * @param own - the control's own `endAdornment`, `inputProps` and `readOnly` inputs.
 * @returns props to merge over the control's inputs.
 */
export function inputFieldProps(
  field: MuiFieldState,
  attributes: MuiDomAttributeProps,
  own: InputOwnProps,
): Record<string, unknown> {
  const { id, native } = splitInputAttributes(attributes);
  return {
    id,
    // `undefined`, not `false`: MUI then takes the state of a surrounding `FormControl`.
    disabled: field.disabled() || undefined,
    required: field.required() || undefined,
    error: own.error ?? (field.error() || undefined),
    readOnly: own.readOnly || field.readonly() || undefined,
    pending: field.pending() || undefined,
    pendingLabel: field.pendingLabel(),
    inputProps: { ...own.inputProps, ...native },
  };
}
