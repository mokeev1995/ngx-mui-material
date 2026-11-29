import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSlider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-slider-sizes-demo',
  imports: [MuiSlider],
  template: `
    <mui-slider size="small" [value]="30" aria-label="small" />
    <mui-slider [value]="30" aria-label="medium" />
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
export class SliderSizesDemo {
  protected readonly t = t;
}
