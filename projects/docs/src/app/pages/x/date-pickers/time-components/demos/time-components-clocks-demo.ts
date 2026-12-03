import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import {
  MuiTimeClock,
  MuiDigitalClock,
  MuiMultiSectionDigitalClock,
} from 'ngx-mui-material/x-date-pickers';

@Component({
  selector: 'docs-time-components-clocks-demo',
  imports: [MuiTimeClock, MuiDigitalClock, MuiMultiSectionDigitalClock],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start">
      <mui-time-clock [(value)]="value" />
      <mui-digital-clock [(value)]="value" style="height: 280px; display: block" />
      <mui-multi-section-digital-clock [(value)]="value" />
    </div>
    <p>{{ value()?.format('HH:mm') }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeComponentsClocksDemo {
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-14T10:30'));
}
