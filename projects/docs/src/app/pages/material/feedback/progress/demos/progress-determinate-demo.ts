import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { MuiCircularProgress, MuiLinearProgress } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-progress-determinate-demo',
  imports: [MuiCircularProgress, MuiLinearProgress],
  template: `
    <mui-circular-progress
      variant="determinate"
      [value]="progress()"
      [aria-label]="t({ en: 'Upload progress', ru: 'Ход загрузки' })"
    />
    <mui-linear-progress
      variant="determinate"
      [value]="progress()"
      [aria-label]="t({ en: 'Upload progress', ru: 'Ход загрузки' })"
    />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 16px;
      align-items: flex-start;
    }
    mui-linear-progress {
      width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressDeterminateDemo {
  protected readonly t = t;
  protected readonly progress = signal(10);

  constructor() {
    const timer = setInterval(
      () => this.progress.update((value) => (value >= 100 ? 0 : value + 10)),
      800,
    );
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}
