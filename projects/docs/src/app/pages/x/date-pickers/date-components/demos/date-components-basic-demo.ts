import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiDatePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-components-basic-demo',
  imports: [MuiDatePicker],
  template: ` <mui-date-picker [label]="label" [(value)]="value" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateComponentsBasicDemo {
  protected readonly label = t({ en: 'Date', ru: 'Дата' });
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-14'));
}
