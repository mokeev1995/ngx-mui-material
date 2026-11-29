import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiSlider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-slider-continuous-demo',
  imports: [MuiSlider],
  template: `
    <mui-slider aria-label="Volume" [(value)]="volume" />
    <mui-slider aria-label="Disabled" [disabled]="true" [value]="30" />
    <span>{{ t({ en: 'Volume:', ru: 'Громкость:' }) }} {{ volume() }}</span>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 12px;
      max-width: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SliderContinuousDemo {
  protected readonly t = t;
  protected readonly volume = signal(30);
}
