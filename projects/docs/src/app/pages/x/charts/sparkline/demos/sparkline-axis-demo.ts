import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSparkLineChart } from 'ngx-mui-material/x-charts';
import { MONTHS, SALES } from '../../sample';

@Component({
  selector: 'docs-sparkline-axis-demo',
  imports: [MuiSparkLineChart],
  template: `
    <div class="row">
      <mui-spark-line-chart [data]="data" [xAxis]="xAxis" [showTooltip]="true" [height]="80" />
      <mui-spark-line-chart [data]="data" [yAxis]="{ min: 0, max: 100 }" [height]="80" />
    </div>
  `,
  styles: `
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }
    .row > * {
      flex: 1 1 160px;
    }
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SparklineAxisDemo {
  protected readonly data = SALES;
  // The tooltip shows the month instead of the index.
  protected readonly xAxis = { scaleType: 'band' as const, data: MONTHS };
}
