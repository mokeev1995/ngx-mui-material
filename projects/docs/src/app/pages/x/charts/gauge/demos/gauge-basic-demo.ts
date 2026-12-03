import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiGauge } from 'ngx-mui-material/x-charts';

@Component({
  selector: 'docs-gauge-basic-demo',
  imports: [MuiGauge],
  template: `
    <div class="row">
      <mui-gauge [value]="75" [width]="160" [height]="160" />
      <mui-gauge [value]="0" [valueMin]="-20" [valueMax]="40" [width]="160" [height]="160" />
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
export class GaugeBasicDemo {}
