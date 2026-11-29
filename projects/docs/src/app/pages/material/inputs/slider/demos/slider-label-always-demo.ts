import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSlider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-slider-label-always-demo',
  imports: [MuiSlider],
  template: `
    <mui-slider
      aria-label="Always visible"
      [value]="40"
      valueLabelDisplay="on"
      [step]="10"
      [marks]="true"
    />
  `,
  styles: `
    :host {
      display: block;
      max-width: 360px;
      padding-top: 32px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SliderLabelAlwaysDemo {
  protected readonly t = t;
}
