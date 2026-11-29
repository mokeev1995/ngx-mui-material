import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSlider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-slider-track-demo',
  imports: [MuiSlider],
  template: `
    <mui-slider aria-label="Normal" [value]="30" />
    <mui-slider aria-label="Inverted" [value]="30" track="inverted" />
    <mui-slider aria-label="No track" [value]="30" [track]="false" />
    <mui-slider aria-label="Secondary" [value]="30" color="secondary" />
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
export class SliderTrackDemo {
  protected readonly t = t;
}
