import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiSlider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

/** The slider moves linearly, `scale` maps its position to the value that is shown and stored. */
const scale = (position: number): number => 2 ** position;

@Component({
  selector: 'docs-slider-non-linear-scale-demo',
  imports: [MuiSlider],
  template: `
    <mui-slider
      [aria-label]="t({ en: 'Storage', ru: 'Хранилище' })"
      [(value)]="position"
      [min]="5"
      [max]="30"
      [step]="1"
      [scale]="scale"
      [valueLabelFormat]="format"
      valueLabelDisplay="auto"
    />
    <span>{{ t({ en: 'Storage', ru: 'Хранилище' }) }}: {{ format(scale(+position())) }}</span>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
      max-width: 420px;
    }
    mui-slider {
      align-self: stretch;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SliderNonLinearScaleDemo {
  protected readonly t = t;
  protected readonly scale = scale;
  protected readonly position = signal<number | number[]>(10);

  protected format = (bytes: number): string => {
    const units = ['B', 'KB', 'MB', 'GB'];
    let unit = 0;
    let size = bytes;
    while (size >= 1024 && unit < units.length - 1) {
      size /= 1024;
      unit += 1;
    }
    return `${size} ${units[unit]}`;
  };
}
