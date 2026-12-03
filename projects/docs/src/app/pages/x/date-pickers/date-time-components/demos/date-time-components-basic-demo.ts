import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiDateTimePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-time-components-basic-demo',
  imports: [MuiDateTimePicker],
  template: ` <mui-date-time-picker [label]="label" [(value)]="value" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateTimeComponentsBasicDemo {
  protected readonly label = t({ en: 'Date and time', ru: 'Дата и время' });
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-14T10:30'));
}
