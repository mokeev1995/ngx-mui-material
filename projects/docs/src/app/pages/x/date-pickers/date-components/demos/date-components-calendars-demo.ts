import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import {
  MuiDateCalendar,
  MuiMonthCalendar,
  MuiYearCalendar,
} from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-components-calendars-demo',
  imports: [MuiDateCalendar, MuiMonthCalendar, MuiYearCalendar],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 16px">
      <mui-date-calendar [(value)]="value" />
      <mui-month-calendar [(value)]="value" />
      <mui-year-calendar [(value)]="value" />
    </div>
    <p>{{ text }}: {{ value()?.format('LL') }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateComponentsCalendarsDemo {
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-14'));
  protected readonly text = t({ en: 'One value, three views', ru: 'Одно значение, три вида' });
}
