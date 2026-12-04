import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiLineChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-charts-guides-axes-demo',
  imports: [MuiLineChart],
  template: `<mui-line-chart [xAxis]="xAxis" [yAxis]="yAxis" [series]="series" [height]="280" />`,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsGuidesAxesDemo {
  protected readonly xAxis = [
    { scaleType: 'point' as const, data: MONTHS, label: t({ en: 'Month', ru: 'Месяц' }) },
  ];
  protected readonly yAxis = [{ label: t({ en: 'Thousands', ru: 'Тысячи' }), min: 0 }];
  protected readonly series = [{ data: SALES, label: SALES_LABEL }];
}
