import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { MuiCircularProgress, MuiLinearProgress } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-progress-label-demo',
  imports: [MuiCircularProgress, MuiLinearProgress],
  template: `
    <div class="circle">
      <mui-circular-progress
        variant="determinate"
        [value]="progress()"
        [aria-label]="t({ en: 'Progress', ru: 'Прогресс' })"
      />
      <span class="label">{{ progress() }}%</span>
    </div>
    <div class="bar">
      <mui-linear-progress
        variant="determinate"
        [value]="progress()"
        [aria-label]="t({ en: 'Progress', ru: 'Прогресс' })"
      />
      <span>{{ progress() }}%</span>
    </div>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .circle {
      position: relative;
      display: inline-flex;
      align-self: flex-start;
    }
    .label {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
    }
    .bar {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .bar mui-linear-progress {
      flex: 1;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressLabelDemo {
  protected readonly t = t;
  protected readonly progress = signal(30);

  constructor() {
    const timer = setInterval(
      () => this.progress.update((value) => (value >= 100 ? 0 : value + 10)),
      800,
    );
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}
