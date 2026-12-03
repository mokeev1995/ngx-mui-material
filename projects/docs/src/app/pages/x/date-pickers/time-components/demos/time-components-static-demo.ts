import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiStaticTimePicker } from 'ngx-mui-material/x-date-pickers';

@Component({
  selector: 'docs-time-components-static-demo',
  imports: [MuiStaticTimePicker],
  template: ` <mui-static-time-picker displayStaticWrapperAs="desktop" [(value)]="value" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeComponentsStaticDemo {
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-14T10:30'));
}
