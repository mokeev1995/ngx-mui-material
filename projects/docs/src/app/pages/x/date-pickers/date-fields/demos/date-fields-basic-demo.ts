import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiDateField } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-fields-basic-demo',
  imports: [MuiDateField],
  template: ` <mui-date-field [label]="label" [(value)]="value" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateFieldsBasicDemo {
  protected readonly label = t({ en: 'Date', ru: 'Дата' });
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-14'));
}
