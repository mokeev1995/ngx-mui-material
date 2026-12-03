import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiScatterChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { points } from '../../sample';

@Component({
  selector: 'docs-scatter-styling-demo',
  imports: [MuiScatterChart],
  template: `
    <mui-scatter-chart
      [series]="series"
      [yAxis]="yAxis"
      [grid]="{ horizontal: true, vertical: true }"
      [height]="300"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScatterStylingDemo {
  protected readonly series = [
    { data: points(60, 5), markerSize: 5, label: t({ en: 'Measurements', ru: 'Замеры' }) },
  ];
  // A piecewise color map on the y axis colors the points by their value.
  protected readonly yAxis = [
    {
      colorMap: {
        type: 'piecewise' as const,
        thresholds: [30, 60],
        colors: ['#43a047', '#fdd835', '#e53935'],
      },
    },
  ];
}
