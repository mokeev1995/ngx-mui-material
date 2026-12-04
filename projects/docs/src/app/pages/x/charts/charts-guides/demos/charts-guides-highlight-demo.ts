import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiLineChart } from 'ngx-mui-material/x-charts';
import { COSTS, COSTS_LABEL, MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-charts-guides-highlight-demo',
  imports: [MuiLineChart],
  template: `<mui-line-chart
    [xAxis]="xAxis"
    [series]="series"
    [axisHighlight]="highlight"
    [height]="280"
  />`,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsGuidesHighlightDemo {
  protected readonly xAxis = [{ scaleType: 'point' as const, data: MONTHS }];
  protected readonly series = [
    { data: SALES, label: SALES_LABEL },
    { data: COSTS, label: COSTS_LABEL },
  ];
  protected readonly highlight = { x: 'line' as const, y: 'none' as const };
}
