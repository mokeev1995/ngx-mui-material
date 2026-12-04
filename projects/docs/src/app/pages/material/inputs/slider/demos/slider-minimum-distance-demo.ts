import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiSlider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

const MIN_DISTANCE = 10;

@Component({
  selector: 'docs-slider-minimum-distance-demo',
  imports: [MuiSlider],
  template: `
    <mui-slider
      [aria-label]="t({ en: 'Minimum distance', ru: 'Минимальное расстояние' })"
      [value]="range()"
      (valueChange)="onChange($event)"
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
export class SliderMinimumDistanceDemo {
  protected readonly t = t;
  protected readonly range = signal<number[]>([20, 37]);

  /** Keeps the thumbs at least `MIN_DISTANCE` apart: moves the other thumb out of the way. */
  protected onChange(value: number | number[] | undefined): void {
    if (!Array.isArray(value)) return;
    const [from, to] = value as [number, number];
    const [oldFrom] = this.range();
    if (to - from >= MIN_DISTANCE) {
      this.range.set([from, to]);
    } else if (from !== oldFrom) {
      this.range.set([
        Math.min(from, 100 - MIN_DISTANCE),
        Math.min(from, 100 - MIN_DISTANCE) + MIN_DISTANCE,
      ]);
    } else {
      const end = Math.max(to, MIN_DISTANCE);
      this.range.set([end - MIN_DISTANCE, end]);
    }
  }
}
