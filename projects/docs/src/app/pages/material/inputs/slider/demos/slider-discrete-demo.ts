import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSlider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-slider-discrete-demo',
  imports: [MuiSlider],
  template: `
    <mui-slider
      aria-label="Temperature"
      [value]="30"
      [step]="10"
      [marks]="true"
      [min]="10"
      [max]="110"
      valueLabelDisplay="auto"
    />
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
export class SliderDiscreteDemo {
  protected readonly t = t;
}
