import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiTimePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-time-components-validation-demo',
  imports: [MuiTimePicker],
  template: `
    <mui-time-picker
      [label]="label"
      [minTime]="min"
      [maxTime]="max"
      [(value)]="value"
      (errored)="error.set($event)"
    />
    <p>{{ message() }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeComponentsValidationDemo {
  protected readonly min = dayjs('2026-03-14T09:00');
  protected readonly max = dayjs('2026-03-14T18:00');
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-14T20:00'));
  protected readonly error = signal<string | null>('maxTime');
  protected readonly label = t({ en: 'Working hours', ru: 'Рабочее время' });
  protected readonly messages: Record<string, string> = {
    maxTime: t({ en: 'After the end of the day', ru: 'После конца рабочего дня' }),
    minTime: t({ en: 'Before the start of the day', ru: 'До начала рабочего дня' }),
    invalidDate: t({ en: 'Not a time', ru: 'Это не время' }),
  };
  protected message(): string {
    const error = this.error();
    return error
      ? (this.messages[error] ?? error)
      : t({ en: 'The time is valid', ru: 'Время верно' });
  }
}
