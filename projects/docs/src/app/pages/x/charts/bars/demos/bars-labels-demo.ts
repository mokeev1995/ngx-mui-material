import { ChangeDetectionStrategy, Component } from '@angular/core';
import type { BarItem } from '@mui/x-charts';
import { MuiBarChart } from 'ngx-mui-material/x-charts';
import { COSTS, COSTS_LABEL, MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-bars-labels-demo',
  imports: [MuiBarChart],
  template: ` <mui-bar-chart [xAxis]="xAxis" [series]="series" [height]="300" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BarsLabelsDemo {
  protected readonly xAxis = [{ scaleType: 'band' as const, data: MONTHS }];
  protected readonly series = [
    { data: SALES, label: SALES_LABEL, barLabel: 'value' as const },
    {
      data: COSTS,
      label: COSTS_LABEL,
      barLabel: (item: BarItem) => `${item.value}k`,
      barLabelPlacement: 'outside' as const,
    },
  ];
}
