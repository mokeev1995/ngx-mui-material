import { computed, signal } from '@angular/core';
import { injectMuiParseErrors } from 'ngx-mui-material';

/**
 * Keeps the validation error MUI reports for a picker's value (`onError`: `minDate`,
 * `invalidDate`, …) and hands it to the form as an error of the control. Call it in a field
 * initializer of a picker or field wrapper. @internal
 */
export function injectPickerValidation(): { report(error: string | null): void } {
  const current = signal<string | null>(null);
  injectMuiParseErrors(
    computed(() => {
      const kind = current();
      return kind ? [{ kind }] : [];
    }),
  );
  return { report: (error) => current.set(error) };
}
