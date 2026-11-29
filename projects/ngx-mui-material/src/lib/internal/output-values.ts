/**
 * `map` functions for wrapper `outputs` (`injectReactComponent`): turn MUI callback arguments into
 * the value an Angular output or `model()` emits.
 */

/** `onChange(event, value)` → `value` (Slider, Tabs, Autocomplete, pickers …). @internal */
export function ɵsecondArgument<T>(_event: unknown, value: T): T {
  return value;
}

/** `onChange(event)` of a text input → `event.target.value`. @internal */
export function ɵtargetValue(event: { readonly target: { readonly value: string } }): string {
  return event.target.value;
}

/** `onChange(event)` of a checkbox → `event.target.checked`. @internal */
export function ɵtargetChecked(event: { readonly target: { readonly checked: boolean } }): boolean {
  return event.target.checked;
}
