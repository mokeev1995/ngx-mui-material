import type { Dayjs } from 'dayjs';
import { demoErrorMessages } from '../../../../forms-demo-config';
import { t } from '../../../../i18n/i18n';

/** One choice of a select or a radio group. */
export interface Option {
  readonly value: string;
  readonly label: string;
}

/** Countries of the Select. */
export const COUNTRIES: readonly Option[] = [
  { value: 'de', label: t({ en: 'Germany', ru: 'Германия' }) },
  { value: 'fr', label: t({ en: 'France', ru: 'Франция' }) },
  { value: 'it', label: t({ en: 'Italy', ru: 'Италия' }) },
  { value: 'es', label: t({ en: 'Spain', ru: 'Испания' }) },
];

/** Topics of the multiple Select. */
export const INTERESTS: readonly Option[] = [
  { value: 'frontend', label: t({ en: 'Frontend', ru: 'Фронтенд' }) },
  { value: 'backend', label: t({ en: 'Backend', ru: 'Бэкенд' }) },
  { value: 'design', label: t({ en: 'Design', ru: 'Дизайн' }) },
  { value: 'devops', label: 'DevOps' },
];

/** T-shirt sizes of the NativeSelect. */
export const SHIRT_SIZES: readonly string[] = ['S', 'M', 'L', 'XL'];

/** Plans of the RadioGroup. */
export const PLANS: readonly Option[] = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { value: 'business', label: 'Business' },
];

/** Ways to be contacted (ToggleButtonGroup). */
export const CONTACTS: readonly Option[] = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: t({ en: 'Phone', ru: 'Телефон' }) },
  { value: 'chat', label: t({ en: 'Chat', ru: 'Чат' }) },
];

/** Notification channels (a group of checkboxes). */
export const CHANNELS = ['email', 'sms', 'push'] as const;

/** Suggestions of the free-solo Autocomplete. */
export const SKILLS: readonly string[] = ['Angular', 'TypeScript', 'React', 'Node.js', 'CSS'];

/** The shape of the whole form: the three implementations produce the same value. */
export interface Registration {
  name: string;
  email: string;
  password: string;
  confirm: string;
  about: string;
  notes: string;
  country: string;
  interests: string[];
  shirt: string;
  city: string | null;
  skills: string[];
  plan: string;
  contact: string | null;
  channels: Record<(typeof CHANNELS)[number], boolean>;
  terms: boolean;
  newsletter: boolean;
  budget: number[];
  experience: number | null;
  guests: number | null;
  birthday: Dayjs | null;
  arrival: Dayjs | null;
  callTime: Dayjs | null;
  slot: Dayjs | null;
  phones: string[];
}

/** At least 8 characters, a letter and a digit. */
export function isStrongPassword(value: string): boolean {
  return value.length >= 8 && /[A-Za-z]/.test(value) && /\d/.test(value);
}

/** The two passwords are equal; an empty confirmation is for `required` to report. */
export function passwordsMatch(password: string, confirm: string): boolean {
  return confirm === '' || password === confirm;
}

/** At least 18 years old on `now`; no date is for `required` to report. */
export function isAdult(birthday: Dayjs | null, now: Dayjs): boolean {
  return birthday === null || !birthday.add(18, 'year').isAfter(now, 'day');
}

/** At least one channel is on. */
export function hasAnyChannel(channels: Readonly<Record<string, boolean>>): boolean {
  return Object.values(channels).some(Boolean);
}

/** In the future and within 09:00–18:00; no date is for `required` to report. */
export function isWorkingFuture(slot: Dayjs | null, now: Dayjs): boolean {
  if (slot === null) return true;
  const minutes = slot.hour() * 60 + slot.minute();
  return slot.isAfter(now) && minutes >= 9 * 60 && minutes <= 18 * 60;
}

/** Phone number: digits, spaces, `+`, `-` and brackets, 7–20 characters. */
export const PHONE_PATTERN = /^[+\d][\d\s()-]{6,19}$/;

/** The text of a validation error of any of the forms libraries: its message, or the demo's text for its key. */
export function errorText(
  error: { kind: string; message?: string },
  params: Record<string, unknown> = {},
): string {
  if (error.message) return error.message;
  const key = error.kind.toLowerCase() === 'minlength' ? 'minlength' : error.kind;
  const message = demoErrorMessages[key];
  return typeof message === 'function' ? String(message({ ...params })) : (message ?? error.kind);
}

/** Labels and texts of the registration form (shared by the three implementations). */
export const LABELS = {
  name: t({ en: 'Name', ru: 'Имя' }),
  email: t({ en: 'Email', ru: 'Почта' }),
  password: t({ en: 'Password', ru: 'Пароль' }),
  confirm: t({ en: 'Confirm password', ru: 'Повтор пароля' }),
  show: t({ en: 'Show password', ru: 'Показать пароль' }),
  hide: t({ en: 'Hide password', ru: 'Скрыть пароль' }),
  about: t({ en: 'About you', ru: 'О себе' }),
  notes: t({ en: 'Notes for the organizers', ru: 'Заметки организаторам' }),
  arrival: t({ en: 'Arrival date', ru: 'Дата приезда' }),
  country: t({ en: 'Country', ru: 'Страна' }),
  interests: t({ en: 'Interests', ru: 'Интересы' }),
  shirt: t({ en: 'T-shirt size', ru: 'Размер футболки' }),
  city: t({ en: 'City', ru: 'Город' }),
  skills: t({ en: 'Skills', ru: 'Навыки' }),
  plan: t({ en: 'Plan', ru: 'Тариф' }),
  contact: t({ en: 'How to contact you', ru: 'Способ связи' }),
  channels: t({ en: 'Notifications', ru: 'Уведомления' }),
  atLeastOne: t({ en: 'Choose at least one', ru: 'Выберите хотя бы один' }),
  terms: t({ en: 'I accept the terms', ru: 'Согласен с условиями' }),
  newsletter: t({ en: 'Send me the newsletter', ru: 'Подписка на рассылку' }),
  budget: t({ en: 'Budget', ru: 'Бюджет' }),
  experience: t({ en: 'How experienced are you', ru: 'Насколько вы опытны' }),
  guests: t({ en: 'Guests (1–10)', ru: 'Гости (1–10)' }),
  birthday: t({ en: 'Date of birth', ru: 'Дата рождения' }),
  callTime: t({ en: 'Best time to call', ru: 'Удобное время звонка' }),
  slot: t({ en: 'Event slot', ru: 'Слот мероприятия' }),
  phone: t({ en: 'Phone', ru: 'Телефон' }),
  addPhone: t({ en: 'Add a phone', ru: 'Добавить телефон' }),
  remove: t({ en: 'Remove', ru: 'Убрать' }),
  register: t({ en: 'Register', ru: 'Зарегистрироваться' }),
  clear: t({ en: 'Clear', ru: 'Очистить' }),
} as const;
