import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiStaticDatePicker } from 'ngx-mui-material/x-date-pickers';

@Component({
  selector: 'docs-date-components-static-demo',
  imports: [MuiStaticDatePicker],
  template: ` <mui-static-date-picker displayStaticWrapperAs="desktop" [(value)]="value" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateComponentsStaticDemo {
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-14'));
}
