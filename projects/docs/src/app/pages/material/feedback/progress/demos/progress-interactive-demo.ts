import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { MuiBox, MuiButton, MuiCircularProgress } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-progress-interactive-demo',
  imports: [MuiBox, MuiButton, MuiCircularProgress],
  template: `
    <mui-box [sx]="{ position: 'relative', display: 'inline-flex' }">
      <mui-button variant="contained" [disabled]="loading()" (click)="run()">
        {{ done() ? t({ en: 'Saved', ru: 'Сохранено' }) : t({ en: 'Save', ru: 'Сохранить' }) }}
      </mui-button>
      @if (loading()) {
        <mui-circular-progress
          [size]="24"
          [aria-label]="t({ en: 'Saving', ru: 'Сохранение' })"
          [sx]="{ position: 'absolute', top: '50%', left: '50%', mt: '-12px', ml: '-12px' }"
        />
      }
    </mui-box>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressInteractiveDemo {
  protected readonly t = t;
  protected readonly loading = signal(false);
  protected readonly done = signal(false);
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected run(): void {
    this.loading.set(true);
    this.done.set(false);
    this.timer = setTimeout(() => {
      this.loading.set(false);
      this.done.set(true);
    }, 1500);
  }
}
