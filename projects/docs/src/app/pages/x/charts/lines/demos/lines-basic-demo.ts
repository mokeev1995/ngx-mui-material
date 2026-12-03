import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiLineChart } from 'ngx-mui-material/x-charts';
import { COSTS_LABEL, MONTHLY, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-lines-basic-demo',
  imports: [MuiLineChart],
  template: `
    <mui-line-chart [dataset]="dataset" [xAxis]="xAxis" [series]="series" [height]="300" />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinesBasicDemo {
  // Rows of a dataset: every series reads its own key.
  protected readonly dataset = MONTHLY;
  protected readonly xAxis = [{ scaleType: 'point' as const, dataKey: 'month' }];
  protected readonly series = [
    { dataKey: 'sales', label: SALES_LABEL },
    { dataKey: 'costs', label: COSTS_LABEL },
  ];
}
