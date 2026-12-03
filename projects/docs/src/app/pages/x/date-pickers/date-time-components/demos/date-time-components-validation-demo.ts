import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiDateTimePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-time-components-validation-demo',
  imports: [MuiDateTimePicker],
  template: `
    <mui-date-time-picker
      [label]="label"
      [minDateTime]="min"
      [maxDateTime]="max"
      [(value)]="value"
      (errored)="error.set($event)"
    />
    <p>{{ message() }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateTimeComponentsValidationDemo {
  protected readonly min = dayjs('2026-03-10T09:00');
  protected readonly max = dayjs('2026-03-20T18:00');
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-25T12:00'));
  protected readonly error = signal<string | null>('maxDate');
  protected readonly label = t({ en: 'Appointment', ru: 'Приём' });
  protected readonly messages: Record<string, string> = {
    maxDate: t({ en: 'After the last allowed moment', ru: 'Позже последнего доступного момента' }),
    minDate: t({ en: 'Before the first allowed moment', ru: 'Раньше первого доступного момента' }),
    invalidDate: t({ en: 'Not a date and time', ru: 'Это не дата и время' }),
  };
  protected message(): string {
    const error = this.error();
    return error
      ? (this.messages[error] ?? error)
      : t({ en: 'The value is valid', ru: 'Значение верно' });
  }
}
