import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiDateTimeField, MuiTimeField } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-fields-time-demo',
  imports: [MuiTimeField, MuiDateTimeField],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 16px">
      <mui-time-field [label]="time" [(value)]="timeValue" />
      <mui-date-time-field [label]="dateTime" [(value)]="dateTimeValue" />
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateFieldsTimeDemo {
  protected readonly time = t({ en: 'Time', ru: 'Время' });
  protected readonly dateTime = t({ en: 'Date and time', ru: 'Дата и время' });
  protected readonly timeValue = signal<Dayjs | null>(dayjs('2026-03-14T10:30'));
  protected readonly dateTimeValue = signal<Dayjs | null>(dayjs('2026-03-14T10:30'));
}
