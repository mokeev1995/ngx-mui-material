import { signal } from '@angular/core';
import type { MuiErrorMessage } from 'ngx-mui-material';
import { t } from './i18n/i18n';

/**
 * When the demos show validation errors. The Forms guide has a switch for it; the documentation
 * app reads it through `withMuiFormErrors({ showWhen })`, a function that reads a signal.
 */
// Written only in the browser (the Forms guide switch): never set it during server rendering,
// the module state is shared by all requests.
export const demoShowErrorsWhen = signal<'touched' | 'dirty' | 'submitted'>('touched');

/** Messages of the demos: Russian in the Russian build, the library's English defaults otherwise. */
export const demoErrorMessages: Readonly<Record<string, MuiErrorMessage>> = {
  required: t({ en: 'This field is required', ru: 'Обязательное поле' }),
  email: t({ en: 'Enter a valid email address', ru: 'Введите настоящий адрес почты' }),
  minlength: (error) =>
    t({
      en: `Enter at least ${String(error['requiredLength'])} characters`,
      ru: `Введите минимум ${String(error['requiredLength'])} символов`,
    }),
  taken: t({ en: 'This email is already taken', ru: 'Эта почта уже занята' }),
};
