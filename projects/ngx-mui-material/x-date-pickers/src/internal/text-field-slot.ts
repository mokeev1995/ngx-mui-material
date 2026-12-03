type Slot = Record<string, unknown> | ((owner: unknown) => Record<string, unknown>) | undefined;
interface SlotProps {
  textField?: Slot;
}

/** What the Angular form state adds to the text field of a picker. @internal */
export interface TextFieldState {
  readonly error?: boolean;
  readonly helperText?: unknown;
  readonly required?: boolean;
  readonly readOnly?: boolean;
  readonly onBlur?: (event: unknown) => void;
  /** Other props of the text field, such as `id` and `aria-*`. */
  readonly [prop: string]: unknown;
}

function merge(own: Record<string, unknown> | undefined, state: TextFieldState) {
  const merged: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(state)) {
    if (value !== undefined && key !== 'onBlur') merged[key] = value;
  }
  Object.assign(merged, own);
  if (state.onBlur) {
    const ours = state.onBlur;
    const theirs = own?.['onBlur'] as ((event: unknown) => void) | undefined;
    merged['onBlur'] = (event: unknown) => {
      theirs?.(event);
      ours(event);
    };
  }
  return merged;
}

/**
 * Merges the form state (error, helper text, required, blur) into `slotProps.textField` of a
 * picker, keeping what the user set. The slot may be an object or MUI's owner-state function.
 * @internal
 */
export function mergeTextFieldSlot<T extends object>(
  slotProps: T | undefined,
  state: TextFieldState,
): T {
  const slot = (slotProps as SlotProps | undefined)?.textField;
  const textField =
    typeof slot === 'function' ? (owner: unknown) => merge(slot(owner), state) : merge(slot, state);
  return { ...slotProps, textField } as T;
}
