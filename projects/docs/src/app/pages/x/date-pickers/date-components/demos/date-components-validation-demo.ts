import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiDatePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-components-validation-demo',
  imports: [MuiDatePicker],
  template: `
    <mui-date-picker
      [label]="label"
      [minDate]="min"
      [maxDate]="max"
      [shouldDisableDate]="weekend"
      [(value)]="value"
      (errored)="error.set($event)"
    />
    <p>{{ message() }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateComponentsValidationDemo {
  protected readonly min = dayjs('2026-03-02');
  protected readonly max = dayjs('2026-03-27');
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-30'));
  protected readonly error = signal<string | null>('maxDate');
  protected readonly label = t({ en: 'A weekday in March', ru: 'Будний день марта' });
  protected readonly weekend = (day: Dayjs) => day.day() === 0 || day.day() === 6;
  protected readonly messages: Record<string, string> = {
    maxDate: t({ en: 'After the last allowed date', ru: 'Позже последней доступной даты' }),
    minDate: t({ en: 'Before the first allowed date', ru: 'Раньше первой доступной даты' }),
    shouldDisableDate: t({ en: 'Weekends are not available', ru: 'В выходные выбрать нельзя' }),
    invalidDate: t({ en: 'Not a date', ru: 'Это не дата' }),
  };
  protected message(): string {
    const error = this.error();
    return error
      ? (this.messages[error] ?? error)
      : t({ en: 'The date is valid', ru: 'Дата верна' });
  }
}
