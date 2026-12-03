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
  requiredTrue: t({ en: 'You need to accept', ru: 'Нужно согласиться' }),
  weakPassword: t({
    en: 'At least 8 characters with a letter and a digit',
    ru: 'Минимум 8 символов, буква и цифра',
  }),
  mismatch: t({ en: 'The passwords differ', ru: 'Пароли не совпадают' }),
  adult: t({ en: 'You must be 18 or older', ru: 'Нужно быть старше 18 лет' }),
  atLeastOne: t({ en: 'Choose at least one', ru: 'Выберите хотя бы один' }),
  workingHours: t({
    en: 'Pick a future time between 09:00 and 18:00',
    ru: 'Выберите будущее время с 09:00 до 18:00',
  }),
  phone: t({ en: 'Enter a phone number', ru: 'Введите номер телефона' }),
  pattern: t({ en: 'Enter a phone number', ru: 'Введите номер телефона' }),
  server: (error) => String(error['message']),
  min: t({ en: 'Too small', ru: 'Слишком мало' }),
  max: t({ en: 'Too large', ru: 'Слишком много' }),
};
