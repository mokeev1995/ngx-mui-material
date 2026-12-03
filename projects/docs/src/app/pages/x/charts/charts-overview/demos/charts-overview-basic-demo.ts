import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBarChart, MuiGauge, MuiLineChart, MuiPieChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { COSTS, COSTS_LABEL, MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-charts-overview-basic-demo',
  imports: [MuiBarChart, MuiGauge, MuiLineChart, MuiPieChart],
  template: `
    <div class="grid">
      <mui-bar-chart [xAxis]="bandAxis" [series]="series" [height]="220" />
      <mui-line-chart [xAxis]="xAxis" [series]="series" [height]="220" />
      <mui-pie-chart [series]="pie" [height]="200" />
      <mui-gauge [value]="72" [startAngle]="-110" [endAngle]="110" [height]="200" />
    </div>
  `,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 16px;
    }
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsOverviewBasicDemo {
  protected readonly xAxis = [{ scaleType: 'point' as const, data: MONTHS }];
  protected readonly bandAxis = [{ scaleType: 'band' as const, data: MONTHS }];
  protected readonly series = [
    { data: SALES, label: SALES_LABEL },
    { data: COSTS, label: COSTS_LABEL },
  ];
  protected readonly pie = [
    {
      innerRadius: 40,
      data: [
        { id: 0, value: 45, label: t({ en: 'Web', ru: 'Сайт' }) },
        { id: 1, value: 30, label: t({ en: 'Mobile', ru: 'Приложение' }) },
        { id: 2, value: 25, label: t({ en: 'Store', ru: 'Магазин' }) },
      ],
    },
  ];
}
