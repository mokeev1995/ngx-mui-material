import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBarChart } from 'ngx-mui-material/x-charts';
import { COSTS, COSTS_LABEL, MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-charts-guides-toolbar-demo',
  imports: [MuiBarChart],
  template: `<mui-bar-chart
    [xAxis]="xAxis"
    [series]="series"
    [showToolbar]="true"
    [height]="300"
  />`,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsGuidesToolbarDemo {
  protected readonly xAxis = [{ scaleType: 'band' as const, data: MONTHS }];
  protected readonly series = [
    { data: SALES, label: SALES_LABEL },
    { data: COSTS, label: COSTS_LABEL },
  ];
}
