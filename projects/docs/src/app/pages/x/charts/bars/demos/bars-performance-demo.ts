import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBarChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { seeded } from '../../sample';

@Component({
  selector: 'docs-bars-performance-demo',
  imports: [MuiBarChart],
  template: `
    <mui-bar-chart
      renderer="svg-batch"
      [xAxis]="xAxis"
      [series]="series"
      [hideLegend]="true"
      [height]="300"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BarsPerformanceDemo {
  private readonly random = seeded(11);
  protected readonly xAxis = [
    { scaleType: 'band' as const, data: Array.from({ length: 365 }, (_, day) => day + 1) },
  ];
  protected readonly series = [
    {
      data: Array.from({ length: 365 }, () => Math.round(this.random() * 100)),
      label: t({ en: 'Visits per day', ru: 'Визиты за день' }),
    },
  ];
}
