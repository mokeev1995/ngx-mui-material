import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiInput, MuiSlider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-slider-input-field-demo',
  imports: [MuiInput, MuiSlider],
  template: `
    <mui-slider
      [aria-label]="t({ en: 'Volume', ru: 'Громкость' })"
      [value]="volume()"
      (valueChange)="setVolume($event)"
    />
    <mui-input
      type="number"
      size="small"
      [aria-label]="t({ en: 'Volume value', ru: 'Значение громкости' })"
      [value]="'' + volume()"
      (valueChange)="setVolume($event)"
      [inputProps]="{ min: 0, max: 100, step: 5 }"
    />
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: 16px;
      max-width: 420px;
    }
    mui-slider {
      flex: 1;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SliderInputFieldDemo {
  protected readonly t = t;
  protected readonly volume = signal(30);

  /** The slider and the input both write here: the value is clamped to the range of the slider. */
  protected setVolume(value: unknown): void {
    const number = Number(Array.isArray(value) ? value[0] : value);
    if (!Number.isNaN(number)) this.volume.set(Math.min(100, Math.max(0, number)));
  }
}
