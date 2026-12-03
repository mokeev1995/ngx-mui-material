import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import type { TimeView } from '@mui/x-date-pickers/models';
import { MuiTimePicker } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-time-components-views-demo',
  imports: [MuiTimePicker],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 16px">
      <mui-time-picker
        [label]="seconds"
        [ampm]="false"
        [views]="secondViews"
        format="HH:mm:ss"
        [(value)]="value"
      />
      <mui-time-picker [label]="step" [minutesStep]="15" [(value)]="value" />
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeComponentsViewsDemo {
  protected readonly secondViews: TimeView[] = ['hours', 'minutes', 'seconds'];
  protected readonly seconds = t({ en: '24 hours, with seconds', ru: '24 часа, с секундами' });
  protected readonly step = t({ en: 'Minutes in steps of 15', ru: 'Минуты с шагом 15' });
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-14T10:30:15'));
}
