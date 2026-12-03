import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import type { BarItemIdentifier, ChartsAxisData } from '@mui/x-charts';
import { MuiBarChart } from 'ngx-mui-material/x-charts';
import { COSTS, COSTS_LABEL, MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-bars-click-demo',
  imports: [JsonPipe, MuiBarChart],
  template: `
    <mui-bar-chart
      [xAxis]="xAxis"
      [series]="series"
      [height]="300"
      (itemClick)="item.set($event)"
      (axisClick)="axis.set($event)"
    />
    <pre>
(itemClick): {{ item() | json }}
(axisClick): {{ axis()?.axisValue ?? '—' }}</pre>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BarsClickDemo {
  protected readonly xAxis = [{ scaleType: 'band' as const, data: MONTHS }];
  protected readonly series = [
    { id: 'sales', data: SALES, label: SALES_LABEL },
    { id: 'costs', data: COSTS, label: COSTS_LABEL },
  ];
  protected readonly item = signal<BarItemIdentifier | null>(null);
  protected readonly axis = signal<ChartsAxisData | null>(null);
}
