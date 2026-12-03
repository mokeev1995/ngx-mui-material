import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSparkLineChart } from 'ngx-mui-material/x-charts';

@Component({
  selector: 'docs-sparkline-line-demo',
  imports: [MuiSparkLineChart],
  template: `
    <div class="row">
      <mui-spark-line-chart [data]="data" [area]="true" [height]="80" />
      <mui-spark-line-chart [data]="data" curve="natural" [area]="true" [height]="80" />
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
export class SparklineLineDemo {
  protected readonly data = [3, -10, -2, 5, 7, -2, 4, 6];
}
