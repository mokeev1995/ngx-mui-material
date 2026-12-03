import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { MuiLineChart } from 'ngx-mui-material/x-charts';
import { COSTS, COSTS_LABEL, MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-lines-click-demo',
  imports: [JsonPipe, MuiLineChart],
  template: `
    <mui-line-chart
      [xAxis]="xAxis"
      [series]="series"
      [height]="300"
      (markClick)="last.set({ output: 'markClick', value: $event })"
      (lineClick)="last.set({ output: 'lineClick', value: $event })"
      (areaClick)="last.set({ output: 'areaClick', value: $event })"
      (axisClick)="last.set({ output: 'axisClick', value: $event?.axisValue })"
    />
    <pre>{{ last() | json }}</pre>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinesClickDemo {
  protected readonly xAxis = [{ scaleType: 'point' as const, data: MONTHS }];
  protected readonly series = [
    { id: 'sales', data: SALES, label: SALES_LABEL, area: true },
    { id: 'costs', data: COSTS, label: COSTS_LABEL },
  ];
  protected readonly last = signal<{ output: string; value: unknown } | null>(null);
}
