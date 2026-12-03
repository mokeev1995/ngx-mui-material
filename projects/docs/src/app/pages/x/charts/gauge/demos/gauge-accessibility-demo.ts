import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiGauge } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

let nextId = 0;

@Component({
  selector: 'docs-gauge-accessibility-demo',
  imports: [MuiGauge],
  template: `
    <p [id]="labelId">{{ labels.battery }}</p>
    <mui-gauge
      [value]="6"
      [valueMax]="12"
      [aria-labelledby]="labelId"
      [aria-valuetext]="labels.valueText"
      [width]="160"
      [height]="160"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GaugeAccessibilityDemo {
  protected readonly labelId = `gauge-battery-label-${nextId++}`;
  protected readonly labels = {
    battery: t({ en: 'Battery level', ru: 'Заряд батареи' }),
    valueText: t({ en: '50% (6 hours) left', ru: '50% (6 часов) осталось' }),
  };
}
