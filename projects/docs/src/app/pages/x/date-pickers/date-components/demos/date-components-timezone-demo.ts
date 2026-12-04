import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import type { Dayjs } from 'dayjs';
import { MuiDatePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

dayjs.extend(utc);
dayjs.extend(timezone);

@Component({
  selector: 'docs-date-components-timezone-demo',
  imports: [MuiDatePicker],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 16px">
      <mui-date-picker [label]="tokyo" timezone="Asia/Tokyo" [(value)]="value" />
      <mui-date-picker [label]="utcLabel" timezone="UTC" [(value)]="value" />
    </div>
    <p>{{ value()?.toISOString() }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateComponentsTimezoneDemo {
  protected readonly value = signal<Dayjs | null>(dayjs.utc('2026-03-14T23:30:00Z'));
  protected readonly tokyo = t({ en: 'Shown in Tokyo', ru: 'Время в Токио' });
  protected readonly utcLabel = t({ en: 'Shown in UTC', ru: 'Время в UTC' });
}
