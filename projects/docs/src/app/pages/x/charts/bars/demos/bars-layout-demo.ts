import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBarChart } from 'ngx-mui-material/x-charts';
import { MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-bars-layout-demo',
  imports: [MuiBarChart],
  template: `
    <mui-bar-chart
      layout="horizontal"
      [yAxis]="yAxis"
      [xAxis]="xAxis"
      [series]="series"
      [height]="320"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BarsLayoutDemo {
  protected readonly yAxis = [{ scaleType: 'band' as const, data: MONTHS, width: 48 }];
  protected readonly xAxis = [{ label: SALES_LABEL }];
  protected readonly series = [{ data: SALES, label: SALES_LABEL }];
}
