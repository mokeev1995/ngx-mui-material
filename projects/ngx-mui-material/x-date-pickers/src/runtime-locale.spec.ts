import { ChangeDetectionStrategy, Component, Injectable, inject, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { type Dayjs } from 'dayjs';
import 'dayjs/locale/ru';
import { withMuiFormErrors } from 'ngx-mui-material';
import { renderHost } from '../../test/render';
import { settle } from '../../test/act';
import { MuiDateCalendar } from './date-calendar/date-calendar';
import { MuiDateField } from './date-field/date-field';
import { withDatePickers } from './with-date-pickers/with-date-pickers';

/** What an application's i18n service (Transloco, ngx-translate, own) looks like to the library. */
@Injectable({ providedIn: 'root' })
class I18n {
  readonly lang = signal<'en' | 'ru'>('ru');
}

const TEXTS = {
  en: { previousMonth: 'Previous month', minDate: 'The date is too early' },
  ru: { previousMonth: 'Предыдущий месяц', minDate: 'Дата слишком ранняя' },
};

/** Date and time pickers localized from the i18n service, read in an injection context. */
const datePickers = () =>
  withDatePickers(() => {
    const lang = inject(I18n).lang();
    return {
      dateAdapter: AdapterDayjs,
      adapterLocale: lang,
      localeText: { previousMonth: TEXTS[lang].previousMonth },
    };
  });

/** Form error messages translated by the same service. */
const formErrors = () =>
  withMuiFormErrors(() => {
    const lang = inject(I18n).lang;
    return { messages: { minDate: () => TEXTS[lang()].minDate }, showWhen: () => true };
  });

@Component({
  imports: [MuiDateCalendar],
  template: `<mui-date-calendar [value]="value" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Calendar {
  readonly value = dayjs('2026-03-04');
}

@Component({
  imports: [MuiDateField, ReactiveFormsModule],
  template: `<mui-date-field [formControl]="control" [minDate]="min" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Field {
  readonly min = dayjs('2026-01-01');
  readonly control = new FormControl<Dayjs | null>(null);
}

const label = (el: HTMLElement) =>
  el.querySelector('.MuiPickersCalendarHeader-label')?.textContent ?? '';
const previous = (el: HTMLElement) =>
  el.querySelector('.MuiPickersArrowSwitcher-previousIconButton')?.getAttribute('aria-label');

function type(el: HTMLElement, text: string): void {
  const input = el.querySelector<HTMLInputElement>('input')!;
  const setter = Object.getOwnPropertyDescriptor(
    Object.getPrototypeOf(input) as object,
    'value',
  )!.set!;
  setter.call(input, text);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

const helper = (el: HTMLElement) => el.querySelector('.MuiFormHelperText-root')?.textContent;

/** The user switches the language of the application: the pickers must follow without a reload. */
describe('changing the locale at runtime', () => {
  it('re-localizes a mounted calendar: month names and texts', async () => {
    const { el } = await renderHost(Calendar, [], [datePickers()]);
    expect(label(el)).toBe('март 2026');
    expect(previous(el)).toBe('Предыдущий месяц');

    TestBed.inject(I18n).lang.set('en');
    await settle(4);

    expect(label(el)).toBe('March 2026');
    expect(previous(el)).toBe('Previous month');
  });

  it('keeps the selected date and goes back to the first language', async () => {
    const { el } = await renderHost(Calendar, [], [datePickers()]);
    const i18n = TestBed.inject(I18n);
    i18n.lang.set('en');
    await settle(4);
    i18n.lang.set('ru');
    await settle(4);
    expect(label(el)).toBe('март 2026');
    expect(el.querySelector('[aria-selected="true"]')?.textContent).toBe('4');
  });

  it('translates the validation message of a form control that is already invalid', async () => {
    const { el, host } = await renderHost(Field, [], [datePickers(), formErrors()]);
    type(el, '01.01.2020');
    await settle(4);
    expect(host.control.errors).toHaveProperty('minDate');
    expect(helper(el)).toBe('Дата слишком ранняя');

    TestBed.inject(I18n).lang.set('en');
    await settle(4);

    expect(helper(el)).toBe('The date is too early');
  });

  it('re-formats the sections of a field and keeps its value', async () => {
    const { el, host } = await renderHost(Field, [], [datePickers(), formErrors()]);
    host.control.setValue(dayjs('2026-03-04'));
    await settle(4);
    const text = () => el.querySelector('input')?.value;
    expect(text()).toBe('04.03.2026');

    TestBed.inject(I18n).lang.set('en');
    await settle(4);

    expect(text()).toBe('03/04/2026');
    expect(host.control.value?.format('YYYY-MM-DD')).toBe('2026-03-04');
  });
});
