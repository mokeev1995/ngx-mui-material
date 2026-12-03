import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MuiSlider } from 'ngx-mui-material/material';
import { MuiGauge } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-gauge-arc-demo',
  imports: [MuiSlider, MuiGauge],
  template: `
    <mui-slider [aria-label]="label" valueLabelDisplay="auto" [(value)]="value" />
    <div class="row">
      <mui-gauge
        [value]="current()"
        [startAngle]="0"
        [endAngle]="360"
        [innerRadius]="'80%'"
        [width]="160"
        [height]="160"
      />
      <mui-gauge
        [value]="current()"
        [startAngle]="-110"
        [endAngle]="110"
        [cornerRadius]="'50%'"
        [width]="160"
        [height]="160"
      />
      <mui-gauge
        [value]="current()"
        [startAngle]="-90"
        [endAngle]="90"
        [outerRadius]="'100%'"
        [width]="160"
        [height]="120"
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
export class GaugeArcDemo {
  protected readonly label = t({ en: 'Value', ru: 'Значение' });
  protected readonly value = signal<number | number[]>(60);
  protected readonly current = computed(() => this.value() as number);
}
