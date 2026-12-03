import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiStaticDateTimePicker } from 'ngx-mui-material/x-date-pickers';

@Component({
  selector: 'docs-date-time-components-static-demo',
  imports: [MuiStaticDateTimePicker],
  template: ` <mui-static-date-time-picker displayStaticWrapperAs="desktop" [(value)]="value" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateTimeComponentsStaticDemo {
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-14T10:30'));
}
