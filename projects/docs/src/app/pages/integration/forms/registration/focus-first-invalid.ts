/**
 * Moves focus to the first invalid control of a form (the controls set `aria-invalid`), or to the
 * control with the given `name`, which the links of an error summary use.
 *
 * @returns whether a control was focused
 */
export function focusFirstInvalid(form: HTMLElement, name?: string): boolean {
  // A wrapper element may carry the same `name` (it has no box and cannot take focus).
  // Signal Forms name the controls by their path (`ng.form2.email`), the other libraries by `name`.
  const selector =
    name === undefined
      ? '[aria-invalid="true"]'
      : `:is(input, textarea, select, button)[name="${CSS.escape(name)}"], :is(input, textarea, select, button)[name$=".${CSS.escape(name)}"]`;
  const target = form.querySelector<HTMLElement>(selector);
  target?.focus();
  return target !== null;
}
