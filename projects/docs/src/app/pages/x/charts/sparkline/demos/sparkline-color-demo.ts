import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSparkLineChart } from 'ngx-mui-material/x-charts';

@Component({
  selector: 'docs-sparkline-color-demo',
  imports: [MuiSparkLineChart],
  template: `
    <div class="row">
      <mui-spark-line-chart [data]="data" color="#e91e63" [height]="80" />
      <mui-spark-line-chart [data]="data" [color]="byMode" [area]="true" [height]="80" />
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
export class SparklineColorDemo {
  protected readonly data = [1, 4, 2, 5, 7, 2, 4, 6];
  // A function of the color scheme: black on light, white on dark.
  protected readonly byMode = (mode: 'light' | 'dark') => (mode === 'dark' ? '#fff' : '#000');
}
