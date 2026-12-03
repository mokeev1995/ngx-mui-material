import { ChangeDetectionStrategy, Component } from '@angular/core';
import type { GaugeFormatterParams } from '@mui/x-charts';
import { MuiGauge } from 'ngx-mui-material/x-charts';

@Component({
  selector: 'docs-gauge-text-demo',
  imports: [MuiGauge],
  template: `
    <mui-gauge
      [value]="42"
      [valueMax]="50"
      [text]="text"
      [startAngle]="-110"
      [endAngle]="110"
      [width]="200"
      [height]="200"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GaugeTextDemo {
  protected readonly text = ({ value, valueMax }: GaugeFormatterParams) => `${value} / ${valueMax}`;
}
