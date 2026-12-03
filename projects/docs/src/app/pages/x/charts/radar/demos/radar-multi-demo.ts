import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiRadarChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radar-multi-demo',
  imports: [MuiRadarChart],
  template: ` <mui-radar-chart [radar]="radar" [series]="[lisa, bart]" [height]="260" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RadarMultiDemo {
  protected readonly radar = {
    max: 120,
    metrics: t({
      en: ['Math', 'Chinese', 'English', 'Geography', 'Physics', 'History'],
      ru: ['Математика', 'Китайский', 'Английский', 'География', 'Физика', 'История'],
    }),
  };
  protected readonly lisa = { label: 'Lisa', data: [120, 98, 86, 99, 85, 65] };
  protected readonly bart = { label: 'Bart', data: [65, 72, 110, 80, 98, 100] };
}
