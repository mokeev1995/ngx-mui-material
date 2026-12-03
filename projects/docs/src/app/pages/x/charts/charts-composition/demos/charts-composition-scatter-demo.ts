import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiChartsContainer,
  MuiChartsXAxis,
  MuiChartsYAxis,
  MuiScatterPlot,
} from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { points } from '../../sample';

@Component({
  selector: 'docs-charts-composition-scatter-demo',
  imports: [MuiChartsContainer, MuiScatterPlot, MuiChartsXAxis, MuiChartsYAxis],
  template: `
    <mui-charts-container [series]="series" [xAxis]="axis" [yAxis]="axis" [height]="280">
      <mui-scatter-plot />
      <mui-charts-x-axis />
      <mui-charts-y-axis />
    </mui-charts-container>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsCompositionScatterDemo {
  protected readonly axis = [{ min: 0 }];
  protected readonly series = [
    { type: 'scatter' as const, data: points(40, 3), label: t({ en: 'Group A', ru: 'Группа A' }) },
  ];
}
