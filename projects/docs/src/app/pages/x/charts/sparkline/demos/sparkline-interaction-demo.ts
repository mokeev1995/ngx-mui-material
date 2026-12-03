import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSparkLineChart } from 'ngx-mui-material/x-charts';

@Component({
  selector: 'docs-sparkline-interaction-demo',
  imports: [MuiSparkLineChart],
  template: `
    <div class="row">
      <mui-spark-line-chart
        [data]="data"
        [showTooltip]="true"
        [showHighlight]="true"
        [height]="80"
      />
      <mui-spark-line-chart
        plotType="bar"
        [data]="data"
        [showTooltip]="true"
        [showHighlight]="true"
        [valueFormatter]="format"
        [height]="80"
      />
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
export class SparklineInteractionDemo {
  protected readonly data = [1, 4, 2, 5, 7, 2, 4, 6];
  protected readonly format = (value: number | null) => (value === null ? '' : `${value} °C`);
}
