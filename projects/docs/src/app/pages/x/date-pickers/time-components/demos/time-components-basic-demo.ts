import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiTimePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-time-components-basic-demo',
  imports: [MuiTimePicker],
  template: ` <mui-time-picker [label]="label" [(value)]="value" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeComponentsBasicDemo {
  protected readonly label = t({ en: 'Time', ru: 'Время' });
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-14T10:30'));
}
