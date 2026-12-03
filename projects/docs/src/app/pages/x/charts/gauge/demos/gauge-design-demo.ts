import { ChangeDetectionStrategy, Component } from '@angular/core';
import type { Theme } from '@mui/material/styles';
import { MuiGauge } from 'ngx-mui-material/x-charts';

@Component({
  selector: 'docs-gauge-design-demo',
  imports: [MuiGauge],
  template: `
    <mui-gauge
      [value]="75"
      [startAngle]="-110"
      [endAngle]="110"
      [cornerRadius]="'50%'"
      [sx]="sx"
      [width]="200"
      [height]="200"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GaugeDesignDemo {
  // The parts have classes: MuiGauge-valueArc, MuiGauge-referenceArc, MuiGauge-valueText.
  protected readonly sx = (theme: Theme) => ({
    '& .MuiGauge-valueText': { fontSize: 40, transform: 'translate(0px, 0px)' },
    '& .MuiGauge-valueArc': { fill: '#52b202' },
    '& .MuiGauge-referenceArc': { fill: theme.palette.text.disabled },
  });
}
