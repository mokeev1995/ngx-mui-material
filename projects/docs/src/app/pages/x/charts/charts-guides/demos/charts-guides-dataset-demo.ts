import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBarChart } from 'ngx-mui-material/x-charts';
import { COSTS_LABEL, MONTHLY, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-charts-guides-dataset-demo',
  imports: [MuiBarChart],
  template: `<mui-bar-chart
    [dataset]="dataset"
    [xAxis]="xAxis"
    [series]="series"
    [height]="280"
  />`,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsGuidesDatasetDemo {
  protected readonly dataset = MONTHLY;
  protected readonly xAxis = [{ scaleType: 'band' as const, dataKey: 'month' }];
  protected readonly series = [
    { dataKey: 'sales', label: SALES_LABEL },
    { dataKey: 'costs', label: COSTS_LABEL },
  ];
}
