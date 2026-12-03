import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBarChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { MONTHS } from '../../sample';

@Component({
  selector: 'docs-bars-customization-demo',
  imports: [MuiBarChart],
  template: `
    <mui-bar-chart
      [xAxis]="xAxis"
      [yAxis]="yAxis"
      [series]="series"
      [grid]="{ horizontal: true }"
      [borderRadius]="8"
      [hideLegend]="true"
      [height]="300"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BarsCustomizationDemo {
  protected readonly xAxis = [{ scaleType: 'band' as const, data: MONTHS }];
  // A piecewise color map: losses below zero are red, profits green.
  protected readonly yAxis = [
    {
      colorMap: {
        type: 'piecewise' as const,
        thresholds: [0],
        colors: ['#d32f2f', '#2e7d32'],
      },
    },
  ];
  protected readonly series = [
    { data: [12, -8, 15, -5, 20, 9], label: t({ en: 'Profit', ru: 'Прибыль' }) },
  ];
}
