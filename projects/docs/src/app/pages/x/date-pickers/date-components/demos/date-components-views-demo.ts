import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiDatePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-components-views-demo',
  imports: [MuiDatePicker],
  template: `
    <mui-date-picker
      [label]="label"
      [views]="['year', 'month']"
      openTo="month"
      format="MM/YYYY"
      [(value)]="value"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateComponentsViewsDemo {
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-01'));
  protected readonly label = t({ en: 'Month and year', ru: 'Месяц и год' });
}
