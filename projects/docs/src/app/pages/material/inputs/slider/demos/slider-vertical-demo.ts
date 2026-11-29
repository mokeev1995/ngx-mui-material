import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSlider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-slider-vertical-demo',
  imports: [MuiSlider],
  template: `
    <div class="box">
      <mui-slider
        aria-label="Vertical"
        orientation="vertical"
        [value]="40"
        valueLabelDisplay="auto"
      />
    </div>
  `,
  styles: `
    :host .box {
      height: 200px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SliderVerticalDemo {
  protected readonly t = t;
}
