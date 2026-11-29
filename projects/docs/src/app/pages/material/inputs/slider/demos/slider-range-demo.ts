import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiSlider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-slider-range-demo',
  imports: [MuiSlider],
  template: `
    <mui-slider
      aria-label="Temperature range"
      [(value)]="range"
      valueLabelDisplay="auto"
      [disableSwap]="true"
    />
    <span>{{ range() }}</span>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
      max-width: 420px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SliderRangeDemo {
  protected readonly t = t;
  protected readonly range = signal<number | number[]>([20, 37]);
}
