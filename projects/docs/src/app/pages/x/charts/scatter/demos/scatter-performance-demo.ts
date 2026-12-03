import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiScatterChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { points } from '../../sample';

@Component({
  selector: 'docs-scatter-performance-demo',
  imports: [MuiScatterChart],
  template: `
    <mui-scatter-chart renderer="svg-batch" [series]="series" [height]="300" [hideLegend]="true" />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScatterPerformanceDemo {
  protected readonly series = [
    { data: points(3000, 6), markerSize: 2, label: t({ en: 'Samples', ru: 'Выборка' }) },
  ];
}
